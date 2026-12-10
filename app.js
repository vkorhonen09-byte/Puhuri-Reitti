const tolpat = [
    {
        id: 1,
        nimi: "Puhuri - Lähtö",
        lat: 65.726908,
        lon: 24.565566,
        opastus: "Tervetuloa Puhuri-reitille! Nouda puhuri respasta."
    },
    {
        id: 2,
        nimi: "Puhuri - 2. Piste",
        lat: 65.726319,
        lon: 24.557847,
        opastus: "Havannoi mistä ilmansuunnasta tuuli tulee ja ota hetki iisisti."
    },
    {
        id: 3,
        nimi: "Puhuri - 3. Piste",
        lat: 65.728028,
        lon: 24.554484,
        opastus: "Nauti merimaisemasta ja katso kauas horisonttiin."
    },
    {
        id: 4,
        nimi: "Puhuri - 4. Piste",
        lat: 65.730561,
        lon: 24.554591,
        opastus: "Ihaile rantabulevardia ja vanhoja rakennuksia."
    },
    {
        id: 5,
        nimi: "Puhuri - 5. Piste",
        lat: 65.731770,
        lon: 24.551503,
        opastus: "Ota selfie Kemi veistoksen kanssa."
    },
    {
        id: 6,
        nimi: "Puhuri - 6. Piste",
        lat: 65.729719,
        lon: 24.551507,
        opastus: "Kuljeta katsettasi hitaasti horisonttia pitkin."
    },
    {
        id: 7,
        nimi: "Puhuri - 7. Piste",
        lat: 65.727807,
        lon: 24.558872,
        opastus: "Ihastele metsämaisemaa ja ympäristöä."
    },
    {
        id: 8,
        nimi: "Puhuri - Maali",
        lat: 65.727026,
        lon: 24.565439,
        opastus: "Olet suorittanut reitin! Palauta puhuri respaan."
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

        map = L.map("map");

        const reittiKoordinaatit = tolpat.map(tolppa => [
            tolppa.lat,
            tolppa.lon
        ]);

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution: "© OpenStreetMap"
            }
        ).addTo(map);

        fetch("reitti.geojson")
    .then(response => response.json())
    .then(data => {

        const reittiLayer = L.geoJSON(data, {

            style: {
                color: "#003399",
                weight: 7,
                opacity: 0.95,
                lineCap: "round",
                lineJoin: "round"
            }

        }).addTo(map);

        map.fitBounds(
            reittiLayer.getBounds(),
            {
                padding: [40, 40]
            }
        );

    })
    .catch(error => {

        console.error(
            "Reitin lataus epäonnistui",
            error
        );

    });

        // Tolppamerkit

        tolpat.forEach((tolppa, index) => {

            const numeroIkoni = L.divIcon({
                className: "kemi-marker",
                html: `
                    <div style="
                        background:#003399;
                        color:white;
                        width:32px;
                        height:32px;
                        border-radius:50%;
                        display:flex;
                        justify-content:center;
                        align-items:center;
                        font-weight:bold;
                        font-size:15px;
                        border:2px solid white;
                        box-shadow:0 2px 6px rgba(0,0,0,0.35);
                    ">
                        ${index + 1}
                    </div>
                `,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });

            L.marker(
                [tolppa.lat, tolppa.lon],
                {
                    icon: numeroIkoni
                }
            )
            .addTo(map)
            .bindPopup(`<b>${tolppa.nimi}</b>`);
        });

        gpsStatus.textContent =
            "Kartta valmis. Paina Käynnistä reitti.";

        setTimeout(() => map.invalidateSize(), 300);

    } catch (e) {

        console.error(e);

        gpsStatus.textContent =
            "Kartan lataus epäonnistui.";

        return;
    }

    startBtn.addEventListener(
        "click",
        kaynnistaGPS
    );
};

function kaynnistaGPS() {

    if (!navigator.geolocation) {

        alert(
            "Selaimesi ei tue GPS-paikannusta."
        );

        return;
    }

    infoCard.classList.remove("hidden");

    const kohde =
        tolpat[nykyinenTolppaIndex];

    targetName.textContent =
        kohde.nimi;

    targetDesc.textContent =
        kohde.opastus;

    startBtn.style.display = "none";

    watchId =
        navigator.geolocation.watchPosition(
            paivitaReaaliaikainenSijainti,
            virheGPS,
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
}

function paivitaReaaliaikainenSijainti(
    position
) {

    const userLat =
        position.coords.latitude;

    const userLon =
        position.coords.longitude;

    const accuracy =
        position.coords.accuracy;

    gpsStatus.textContent =
        `GPS päällä (tarkkuus ${Math.round(
            accuracy
        )} m)`;

    if (!userMarker) {

        userCircle =
            L.circle(
                [userLat, userLon],
                {
                    radius: accuracy,
                    color: "#003399",
                    fillColor: "#003399",
                    fillOpacity: 0.12
                }
            ).addTo(map);

        userMarker =
            L.circleMarker(
                [userLat, userLon],
                {
                    radius: 8,
                    color: "#fff",
                    weight: 3,
                    fillColor: "#003399",
                    fillOpacity: 1
                }
            ).addTo(map);

        map.setView(
            [userLat, userLon],
            16
        );

    } else {

        userMarker.setLatLng([
            userLat,
            userLon
        ]);

        userCircle.setLatLng([
            userLat,
            userLon
        ]);

        userCircle.setRadius(
            accuracy
        );
    }

    const kohde =
        tolpat[nykyinenTolppaIndex];

    const etaisyys =
        laskeEtaisyys(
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

        infoCard.classList.add(
            "perilla"
        );

        targetName.textContent =
            `📍 ${kohde.nimi}`;

        distanceTag.textContent =
            "OLET PERILLÄ!";

        targetDesc.innerHTML =
            "<strong>🏋️ Tarkista harjoitusohjeet tolpasta.</strong>";

        if ("vibrate" in navigator) {
            navigator.vibrate(250);
        }

        pingSound?.play().catch(() => {});

        setTimeout(() => {

            if (
                nykyinenTolppaIndex <
                tolpat.length - 1
            ) {

                nykyinenTolppaIndex++;

            } else {

                targetName.textContent =
                    "🏁 Reitti valmis";

                distanceTag.textContent =
                    "";

                targetDesc.textContent =
                    "Onnittelut! Olet suorittanut koko Puhuri-reitin.";

                gpsStatus.textContent =
                    "Reitti suoritettu.";

                if (watchId !== null) {

                    navigator.geolocation
                        .clearWatch(
                            watchId
                        );
                }
            }

            siirtymaKaynnissa =
                false;

        }, 5000);

    } else if (!siirtymaKaynnissa) {

        infoCard.classList.remove(
            "perilla"
        );

        targetName.textContent =
            kohde.nimi;

        distanceTag.textContent =
            `${Math.round(
                etaisyys
            )} m`;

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

    const phi1 =
        lat1 * Math.PI / 180;

    const phi2 =
        lat2 * Math.PI / 180;

    const deltaPhi =
        (lat2 - lat1) *
        Math.PI / 180;

    const deltaLambda =
        (lon2 - lon1) *
        Math.PI / 180;

    const a =
        Math.sin(
            deltaPhi / 2
        ) *
        Math.sin(
            deltaPhi / 2
        ) +
        Math.cos(phi1) *
        Math.cos(phi2) *
        Math.sin(
            deltaLambda / 2
        ) *
        Math.sin(
            deltaLambda / 2
        );

    const c =
        2 *
        Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return R * c;
}

function virheGPS(err) {

    if (err.code === 1) {

        gpsStatus.textContent =
            "Salli sijaintioikeudet selaimelle.";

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
