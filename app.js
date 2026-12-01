const tolpat = [
    { id: 1, nimi: "Puhuri - 1. Piste", lat: 65.726890, lon: 24.565557, opastus: "Tervetuloa Puhuri-reitille! Nouda painot respasta." },
    { id: 2, nimi: "Puhuri - 2. Piste", lat: 65.726330, lon: 24.557853, opastus: "Jatka matkaa eteenpäin reittiä pitkin." },
    { id: 3, nimi: "Puhuri - 3. Piste", lat: 65.728006, lon: 24.554334, opastus: "Seuraa opasteita ja nauti merimaisemasta." },
    { id: 4, nimi: "Puhuri - 4. Piste", lat: 65.730550, lon: 24.554471, opastus: "Kierros jatkuu, siirry kohti seuraavaa rastia." },
    { id: 5, nimi: "Puhuri - 5. Piste (Päätösrasti)", lat: 65.731766, lon: 24.551402, opastus: "Viimeinen rasti! Tämän jälkeen palauta painot respaan." }
];

let nykyinenTolppaIndex = 0;
const REAGOINTI_ETAISYYS = 10;

let map;
let userMarker;
let userCircle;
let tolppaMarkerit = [];

let startBtn, gpsStatus, infoCard, targetName, distanceTag, targetDesc, pingSound;

window.onload = () => {
    startBtn = document.getElementById('start-gps-btn');
    gpsStatus = document.getElementById('gps-status');
    infoCard = document.getElementById('info-card');
    targetName = document.getElementById('target-name');
    distanceTag = document.getElementById('distance-tag');
    targetDesc = document.getElementById('target-desc');
    pingSound = document.getElementById('ping-sound');

    try {
        // Alustetaan kartta vakaaseen perus-OpenStreetMapiin
        map = L.map('map', { zoomControl: true }).setView([65.726890, 24.565557], 14);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19
        }).addTo(map);

        // Asetetaan reittipisteet kartalle
        tolpat.forEach(tolppa => {
            let m = L.marker([tolppa.lat, tolppa.lon]).addTo(map)
                .bindPopup(`<b>${tolppa.nimi}</b>`);
            tolppaMarkerit.push(m);
        });

        // Korjataan kartan palasiksi hajoaminen pakottamalla koon päivitys heti alussa
        setTimeout(() => { 
            map.invalidateSize(); 
        }, 200);

        if (gpsStatus) gpsStatus.textContent = "Kartta valmis. Käynnistä GPS painikkeesta.";
    } catch (e) {
        console.error("Alustusvirhe:", e);
        if (gpsStatus) gpsStatus.textContent = "Kartan latausvirhe. Päivitä sivu.";
    }

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startBtn.textContent = "KÄYNNISTETÄÄN...";
            
            if ("geolocation" in navigator) {
                if (infoCard) infoCard.classList.remove('hidden');
                
                const ensimmainenKohde = tolpat[nykyinenTolppaIndex];
                if (targetName) targetName.textContent = ensimmainenKohde.nimi;
                if (targetDesc) targetDesc.textContent = ensimmainenKohde.opastus;

                // Korjataan kartan koko uudestaan käyttöliittymän muuttuessa
                setTimeout(() => { map.invalidateSize(); }, 100);

                // Käynnistetään puhelimen GPS-seuranta
                navigator.geolocation.watchPosition(paivitaReaaliaikainenSijainti, virheGPS, {
                    enableHighAccuracy: true,
                    timeout: 20000,
                    maximumAge: 0
                });

                startBtn.style.display = 'none';
            } else {
                alert("Puhelimesi selain ei tue GPS-paikannusta.");
            }
        });
    }
};

function paivitaReaaliaikainenSijainti(position) {
    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    if (gpsStatus) gpsStatus.textContent = `GPS päällä (tarkkuus: ${Math.round(accuracy)}m)`;

    // Päivitetään käyttäjän oma sijaintipallo (Kemin sininen)
    if (!userMarker) {
        userCircle = L.circle([userLat, userLon], { radius: accuracy, color: '#003399', fillColor: '#003399', fillOpacity: 0.1, weight: 1 }).addTo(map);
        userMarker = L.circleMarker([userLat, userLon], { radius: 7, color: '#ffffff', fillColor: '#003399', fillOpacity: 1, weight: 2 }).addTo(map);
        map.setView([userLat, userLon], 15);
    } else {
        userMarker.setLatLng([userLat, userLon]);
        userCircle.setLatLng([userLat, userLon]);
        userCircle.setRadius(accuracy);
    }

    const kohde = tolpat[nykyinenTolppaIndex];
    const etaisyys = laskeEtaisyys(userLat, userLon, kohde.lat, kohde.lon);

    if (etaisyys <= REAGOINTI_ETAISYYS) {
        if (infoCard) infoCard.classList.add('perilla');
        if (targetName) targetName.textContent = `📍 ${kohde.nimi}`;
        if (distanceTag) distanceTag.textContent = "PERILLÄ!";
        if (targetDesc) targetDesc.innerHTML = "<strong>🏋️ Katso tämän rastin treeniliikkeet fyysisestä tolpasta edessäsi!</strong>";
        
        if (!infoCard.dataset.halytetty || infoCard.dataset.halytetty != kohde.id) {
            if ("vibrate" in navigator) navigator.vibrate(200); 
            if (pingSound) pingSound.play().catch(e => console.log("Äänivirhe"));
            infoCard.dataset.halytetty = kohde.id;
        }

        setTimeout(() => {
            if (nykyinenTolppaIndex < tolpat.length - 1) {
                nykyinenTolppaIndex++;
            }
        }, 8000);

    } else {
        if (infoCard) infoCard.classList.remove('perilla');
        if (targetName) targetName.textContent = kohde.nimi;
        if (distanceTag) distanceTag.textContent = `${Math.round(etaisyys)}`;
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
    if (err.code === 1) gpsStatus.textContent = "Sijaintivirhe: Salli sijaintiluvat asetuksista.";
    else if (err.code === 2) gpsStatus.textContent = "Sijaintivirhe: GPS-signaalia ei löydy.";
    else if (err.code === 3) gpsStatus.textContent = "Sijaintivirhe: Paikannus aikakatkaistiin.";
    else gpsStatus.textContent = "Sijaintivirhe: Paikannus epäonnistui.";
}
