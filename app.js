// 📍 REITTISI TOLPAT JA NIIDEN TARKAT KEMIN GPS-KOORDINAATIT (Pisteet 1-5)
const tolpat = [
    {
        id: 1,
        nimi: "Puhuri - 1. Piste",
        lat: 65.726890, 
        lon: 24.565557,
        opastus: "Tervetuloa Puhuri-reitille! Nouda painot respasta ja valmistaudu aloittamaan."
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
        lat: 65.730550,
        lon: 24.554471,
        opastus: "Kierros jatkuu, siirry kohti seuraavaa rastia."
    },
    {
        id: 5,
        nimi: "Puhuri - 5. Piste (Päätösrasti)",
        lat: 65.731766,
        lon: 24.551402,
        opastus: "Viimeinen rasti! Tämän jälkeen voit palauttaa painot takaisin respaan."
    }
];

let nykyinenTolppaIndex = 0;
const REAGOINTI_ETAISYYS = 10; // Aktivoituu 10 metrin säteellä tolpasta

let map;
let userMarker;
let userCircle;
let tolppaMarkerit = [];

// Esitellään HTML-elementit globaalisti
let startBtn, gpsStatus, infoCard, targetName, distanceTag, targetDesc, pingSound;

// --- KAIKKI KÄYNNISTETÄÄN VASTA KUN HTML ON LADATTU ---
document.addEventListener("DOMContentLoaded", () => {
    // Haetaan HTML-elementit turvallisesti vasta nyt
    startBtn = document.getElementById('start-gps-btn');
    gpsStatus = document.getElementById('gps-status');
    infoCard = document.getElementById('info-card');
    targetName = document.getElementById('target-name');
    distanceTag = document.getElementById('distance-tag');
    targetDesc = document.getElementById('target-desc');
    pingSound = document.getElementById('ping-sound');

    // 1. Alustetaan kartta tasan KERRAN heti sivun latautuessa
    try {
        map = L.map('map').setView([65.726890, 24.565557], 15);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(map);

        // Piirretään 5 punaista tolppaa valmiiksi kartalle
        tolpat.forEach(tolppa => {
            let m = L.marker([tolppa.lat, tolppa.lon]).addTo(map)
                .bindPopup(`<b>${tolppa.nimi}</b>`);
            tolppaMarkerit.push(m);
        });

        if (gpsStatus) gpsStatus.textContent = "Kartta valmis. Paina käynnistääksesi GPS.";
    } catch (e) {
        console.error("Kartan alustusvirhe:", e);
        if (gpsStatus) gpsStatus.textContent = "Kartan latausvirhe. Päivitä sivu.";
    }

    // 2. Kuunnellaan aloitusnapin painallusta
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startBtn.textContent = "🔄 Käynnistetään GPS...";
            
            if ("geolocation" in navigator) {
                // Tuodaan lasikortti näkyviin ja asetetaan ensimmäisen rastin tiedot heti valmiiksi
                if (infoCard) infoCard.classList.remove('hidden');
                
                const ensimmainenKohde = tolpat[nykyinenTolppaIndex];
                if (targetName) targetName.textContent = ensimmainenKohde.nimi;
                if (targetDesc) targetDesc.textContent = ensimmainenKohde.opastus;

                // Korjataan Leafletin koko-ongelmat mobiilissa
                setTimeout(() => { map.invalidateSize(); }, 100);

                // Aloitetaan jatkuva GPS-seuranta
                navigator.geolocation.watchPosition(paivitaReaaliaikainenSijainti, virheGPS, {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0
                });

                startBtn.style.display = 'none'; // Piilotetaan nappi
                if (gpsStatus) gpsStatus.textContent = "Etsitään GPS-signaalia...";
            } else {
                alert("Puhelimesi selain ei tue GPS-paikannusta.");
            }
        });
    }
});

function paivitaReaaliaikainenSijainti(position) {
    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    if (gpsStatus) gpsStatus.textContent = `GPS päällä (tarkkuus: ${Math.round(accuracy)}m)`;

    // Päivitetään sininen sijaintipallo kartalle
    if (!userMarker) {
        userCircle = L.circle([userLat, userLon], { radius: accuracy, color: '#3182ce', fillOpacity: 0.15 }).addTo(map);
        userMarker = L.circleMarker([userLat, userLon], { radius: 8, color: '#ffffff', fillColor: '#3182ce', fillOpacity: 1, weight: 2 }).addTo(map);
        map.setView([userLat, userLon], 16);
    } else {
        userMarker.setLatLng([userLat, userLon]);
        userCircle.setLatLng([userLat, userLon]);
        userCircle.setRadius(accuracy);
    }

    const kohde = tolpat[nykyinenTolppaIndex];
    const etaisyys = laskeEtaisyys(userLat, userLon, kohde.lat, kohde.lon);

    if (etaisyys <= REAGOINTI_ETAISYYS) {
        // PERILLÄ TOLPALLA
        if (infoCard) infoCard.classList.add('perilla');
        if (targetName) targetName.textContent = `📍 ${kohde.nimi}`;
        if (distanceTag) distanceTag.textContent = "OLET PERILLÄ!";
        if (targetDesc) targetDesc.innerHTML = "<strong>🏋️ Katso tämän rastin treeniliikkeet ja ohjeet fyysisestä tolpasta edessäsi!</strong>";
        
        if (!infoCard.dataset.halytetty || infoCard.dataset.halytetty != kohde.id) {
            if ("vibrate" in navigator) navigator.vibrate(200); 
            if (pingSound) pingSound.play().catch(e => console.log("Äänentoistovirhe"));
            infoCard.dataset.halytetty = kohde.id;
        }

        setTimeout(() => {
            if (nykyinenTolppaIndex < tolpat.length - 1) {
                nykyinenTolppaIndex++;
            }
        }, 8000);

    } else {
        // MATKALLA TOLPALLE
        if (infoCard) infoCard.classList.remove('perilla');
        if (targetName) targetName.textContent = kohde.nimi;
        if (distanceTag) distanceTag.textContent = `${Math.round(etaisyys)} m`;
        if (targetDesc) targetDesc.textContent = kohde.opastus;
    }
}

function laskeEtaisyys(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const phi1 = lat1 * Math.PI / 180;
    const phi2 = lat2 * Math.PI / 180;
    const deltaPhi = (lat2 - lat1) * Math.PI / 180;
    const deltaLambda = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
              Math.cos(phi1) * Math.cos(phi2) *
              Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

function virheGPS(err) {
    if (!gpsStatus) return;
    if (err.code === 1) {
        gpsStatus.textContent = "Sijaintivirhe: Salli sijaintiluvat selaimen asetuksista.";
    } else if (err.code === 2) {
        gpsStatus.textContent = "Sijaintivirhe: GPS-signaalia ei löydy. Mene ulos maastoon.";
    } else if (err.code === 3) {
        gpsStatus.textContent = "Sijaintivirhe: Paikannus aikakatkaistiin. Yritä uudelleen.";
    } else {
        gpsStatus.textContent = "Sijaintivirhe: Paikannus epäonnistui.";
    }
}
