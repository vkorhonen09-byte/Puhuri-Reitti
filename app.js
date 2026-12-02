const tolpat = [
    {
        id: 1,
        nimi: "Puhuri - Lähtö",
        lat: 65.726890,
        lon: 24.565557,
        opastus: "Tervetuloa Puhuri-reitille! Nouda painot respasta."
    },
    {
        id: 2,
        nimi: "Puhuri - 2. Piste",
        lat: 65.726330,
        lon: 24.557853,
        opastus: "Jatka matkaa eteenpäin reittiä pitkin."
    },
    {
        id: 3,
        nimi: "Puhuri - 3. Piste",
        lat: 65.728006,
        lon: 24.554334,
        opastus: "Seuraa opasteita ja nauti merimaisemasta."
    },
    {
        id: 4,
        nimi: "Puhuri - 4. Piste",
        lat: 65.729719,
        lon: 24.551507,
        opastus: "Kierros jatkuu, siirry kohti seuraavaa rastia."
    },
    {
        id: 5,
        nimi: "Puhuri - 5. Piste",
        lat: 65.731804,
        lon: 24.551622,
        opastus: "Matka jatkuu eteenpäin, seuraa karttaa."
    },
    {
        id: 6,
        nimi: "Puhuri - 6. Piste",
        lat: 65.730488,
        lon: 24.554391,
        opastus: "Kierros jatkuu eteenpäin reitillä."
    },
    {
        id: 7,
        nimi: "Puhuri - 7. Piste",
        lat: 65.727770,
        lon: 24.558873,
        opastus: "Lähestytään loppua, suuntaa kohti maalia."
    },
    {
        id: 8,
        nimi: "Puhuri - Maali",
        lat: 65.727026,
        lon: 24.565439,
        opastus: "Olet saapunut maaliin! Palauta painot respaan."
    }
];

const REAGOINTI_ETAISYYS = 20;

let nykyinenTolppaIndex = 0;
let siirtymaKaynnissa = false;
let watchId = null;

let map;
let userMarker;
let userCircle;

let startBtn;
let gpsStatus;
let infoCard;
let targetName;
let distanceTag;
let targetDesc;
let pingSound;

window.onload = () => {

    startBtn = document.getElementById("start-gps-btn");
    gpsStatus = document.getElementById("gps-status");
    infoCard = document.getElementById("info-card");
    targetName = document.getElementById("target-name");
    distanceTag = document.getElementById("distance-tag");
    targetDesc = document.getElementById("target-desc");
    pingSound = document.getElementById("ping-sound");

    try {

        map = L.map("map").setView(
            [65.726890, 24.565557],
            15
        );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution: "© OpenStreetMap"
            }
        ).addTo(map);

        tolpat.forEach((tolppa, index) => {

            const numeroIkoni = L.divIcon({
                className: "kemi-marker",
                html: `
                    <div style="
                        background:#003399;
                        color:white;
                        width:30px;
                        height:30px;
                        border-radius:50%;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        font-weight:bold;
                        border:2px solid white;
                    ">
                        ${index + 1}
                    </div>
                `,
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });

            L.marker(
                [tolppa.lat, tolppa.lon],
                { icon: numeroIkoni }
            )
            .addTo(map)
            .bindPopup(`<b>${tolppa.nimi}</b>`);
        });

        gpsStatus.textContent =
            "Kartta valmis. Paina käynnistääksesi reitti.";

    } catch (e) {

        console.error(e);

        gpsStatus.textContent =
            "Kartan lataus epäonnistui.";

        return;
    }

    startBtn.addEventListener("click", kaynnistaGPS);
};

function kaynnistaGPS() {

    if (!navigator.geolocation) {

        alert("GPS-paikannusta ei tueta.");
        return;
    }

    infoCard.classList.remove("hidden");

    const kohde = tolpat[nykyinenTolppaIndex];

    targetName.textContent = kohde.nimi;
    targetDesc.textContent = kohde.opastus;

    startBtn.style.display = "none";

    watchId = navigator.geolocation.watchPosition(
        paivitaReaaliaikainenSijainti,
        virheGPS,
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
}

function paivitaReaaliaikainenSijainti(position) {

    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    gpsStatus.textContent =
        `GPS päällä (tarkkuus ${Math.round(accuracy)} m)`;

    if (!userMarker) {

        userCircle = L.circle(
            [userLat, userLon],
            {
                radius: accuracy,
                color: "#003399",
                fillOpacity: 0.1
            }
        ).addTo(map);

        userMarker = L.circleMarker(
            [userLat, userLon],
            {
                radius: 7,
                color: "#fff",
                fillColor: "#003399",
                fillOpacity: 1
            }
        ).addTo(map);

        map.setView([userLat, userLon], 16);

    } else {

        userMarker.setLatLng([userLat, userLon]);

        userCircle.setLatLng([userLat, userLon]);
        userCircle.setRadius(accuracy);
    }

    const kohde = tolpat[nykyinenTolppaIndex];

    const etaisyys = laskeEtaisyys(
        userLat,
        userLon,
        kohde.lat,
        kohde.lon
    );

    if (
        etaisyys <= REAGOINTI_ETAISYYS &&
        !siirtymaKaynnissa
    ) {

        siirtymaKaynnissa = true;

        infoCard.classList.add("perilla");

        targetName.textContent = `📍 ${kohde.nimi}`;
        distanceTag.textContent = "OLET PERILLÄ!";

        targetDesc.innerHTML =
            "<strong>Tarkista treeniohjeet tolpasta.</strong>";

        if ("vibrate" in navigator) {
            navigator.vibrate(200);
        }

        pingSound?.play().catch(() => {});

        setTimeout(() => {

            if (nykyinenTolppaIndex < tolpat.length - 1) {

                nykyinenTolppaIndex++;

            } else {

                targetName.textContent =
                    "🏁 Reitti valmis";

                targetDesc.textContent =
                    "Onnittelut! Suoritit koko reitin.";

                if (watchId !== null) {
                    navigator.geolocation.clearWatch(
                        watchId
                    );
                }
            }

            siirtymaKaynnissa = false;

        }, 5000);

    } else if (!siirtymaKaynnissa) {

        infoCard.classList.remove("perilla");

        targetName.textContent = kohde.nimi;

        distanceTag.textContent =
            `${Math.round(etaisyys)} m`;

        targetDesc.textContent =
            kohde.opastus;
    }
}

function laskeEtaisyys(
    lat1,
    lon1,
    lat2,
    lon2
) {

    const R = 6371000;

    const p1 = lat1 * Math.PI / 180;
    const p2 = lat2 * Math.PI / 180;

    const dp =
        (lat2 - lat1) * Math.PI / 180;

    const dl =
        (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dp / 2) *
        Math.sin(dp / 2) +
        Math.cos(p1) *
        Math.cos(p2) *
        Math.sin(dl / 2) *
        Math.sin(dl / 2);

    const c =
        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return R * c;
}

function virheGPS(err) {

    if (err.code === 1) {
        gpsStatus.textContent =
            "Salli sijaintilupa selaimelle.";
    } else if (err.code === 2) {
        gpsStatus.textContent =
            "GPS-signaalia ei löytynyt.";
    } else if (err.code === 3) {
        gpsStatus.textContent =
            "GPS aikakatkaistiin.";
    } else {
        gpsStatus.textContent =
            "Paikannus epäonnistui.";
    }
}
