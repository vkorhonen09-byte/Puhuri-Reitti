const tolpat = [
    { id: 1, nimi: "Puhuri - Lähtö", lat: 65.726890, lon: 24.565557, opastus: "Tervetuloa Puhuri-reitille! Nouda painot respasta." },
    { id: 2, nimi: "Puhuri - 2. Piste", lat: 65.726330, lon: 24.557853, opastus: "Jatka matkaa eteenpäin reittiä pitkin." },
    { id: 3, nimi: "Puhuri - 3. Piste", lat: 65.728006, lon: 24.554334, opastus: "Seuraa opasteita ja nauti merimaisemasta." },
    { id: 4, nimi: "Puhuri - 4. Piste", lat: 65.729719, lon: 24.551507, opastus: "Kierros jatkuu, siirry kohti seuraavaa rastia." },
    { id: 5, nimi: "Puhuri - 5. Piste", lat: 65.731804, lon: 24.551622, opastus: "Matka jatkuu eteenpäin, seuraa karttaa." },
    { id: 6, nimi: "Puhuri - 6. Piste", lat: 65.730488, lon: 24.554391, opastus: "Kierros jatkuu kohti Sauvosaaren urheilupuistoa." },
    { id: 7, nimi: "Puhuri - 7. Piste", lat: 65.727770, lon: 24.558873, opastus: "Lähestytään loppua, suuntaa kohti maalia." },
    { id: 8, nimi: "Puhuri - Maali", lat: 65.727026, lon: 24.565439, opastus: "Olet saapunut maaliin! Palauta painot respaan." }
];

let nykyinenTolppaIndex = 0;
const REAGOINTI_ETAISYYS = 10;

let map;
let userMarker;
let userCircle;
let tolppaMarkerit = [];

let startBtn, gpsStatus, infoCard, targetName, distanceTag, targetDesc, pingSound;

// Alustetaan kaikki vasta kun KOKO IKKUNA ja CSS on täysin valmis
window.onload = () => {
    startBtn = document.getElementById('start-gps-btn');
    gpsStatus = document.getElementById('gps-status');
    infoCard = document.getElementById('info-card');
    targetName = document.getElementById('target-name');
    distanceTag = document.getElementById('distance-tag');
    targetDesc = document.getElementById('target-desc');
    pingSound = document.getElementById('ping-sound');

    try {
        // Luodaan kartta
        map = L.map('map').setView([65.726890, 24.565557], 15);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(map);

        // Piirretään reittipisteet kartalle selkeinä Kemin sinisinä numeropalloina
        tolpat.forEach((tolppa, index) => {
            let numeroIkoni = L.divIcon({
                className: 'kemi-marker',
                html: `<div style="
                    background-color: #003399; 
                    color: white; 
                    width: 28px; 
                    height: 28px; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    font-weight: bold; 
                    font-size: 14px; 
                    border: 2px solid white; 
                    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                ">${index + 1}</div>`,
                iconSize:,    // Korjattu: annettu oikeat mitat palloille
                iconAnchor: [14, 14]   // Korjattu: ankkuroitu pallo keskipisteestään koordinaattiin
            });

            let m = L.marker([tolppa.lat, tolppa.lon], { icon: numeroIkoni }).addTo(map)
                .bindPopup(`<b>${tolppa.nimi}</b>`);
            tolppaMarkerit.push(m);
        });

        // Korjataan kokobugi heti latauksessa
        setTimeout(() => { map.invalidateSize(); }, 300);

        if (gpsStatus) gpsStatus.textContent = "Kartta valmis. Paina käynnistääksesi Puhuri.";
    } catch (e) {
        console.error("Alustusvirhe:", e);
        if (gpsStatus) gpsStatus.textContent = "Kartan latausvirhe. Päivitä sivu.";
    }

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startBtn.textContent = "🔄 Käynnistetään GPS...";
            
            if ("geolocation" in navigator) {
                if (infoCard) infoCard.classList.remove('hidden');
                
                const ensimmainenKohde = tolpat[nykyinenTolppaIndex];
                if (targetName) targetName.textContent = ensimmainenKohde.nimi;
                if (targetDesc) targetDesc.textContent = ensimmainenKohde.opastus;

                setTimeout(() => { map.invalidateSize(); }, 200);

                navigator.geolocation.watchPosition(paivitaReaaliaikainenSijainti, virheGPS, {
                    enableHighAccuracy: true,
                    timeout: 15000,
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

    // Sijaintipallon ja ympyrän väriksi vaihdettu Kemin kaupungin virallinen sininen #003399
    if (!userMarker) {
        userCircle = L.circle([userLat, userLon], { radius: accuracy, color: '#003399', fillColor: '#003399', fillOpacity: 0.1, weight: 1 }).addTo(map);
        userMarker = L.circleMarker([userLat, userLon], { radius: 7, color: '#ffffff', fillColor: '#003399', fillOpacity: 1, weight: 2.5 }).addTo(map);
        map.setView([userLat, userLon], 16);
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
        if (distanceTag) distanceTag.textContent = "OLET PERILLÄ!";
        if (targetDesc) targetDesc.innerHTML = "<strong>🏋️ Katso tämän rastin treeniliikkeet ja ohjeet fyysisestä tolpasta edessäsi!</strong>";
        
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

// Tarkka GPS-virheenkuuntelija
function virheGPS(err) {
    if (!gpsStatus) return;
    if (err.code === 1) gpsStatus.textContent = "Sijaintivirhe: Salli sijaintiluvat asetuksista.";
    else if (err.code === 2) gpsStatus.textContent = "Sijaintivirhe: GPS-signaalia ei löydy.";
    else if (err.code === 3) gpsStatus.textContent = "Sijaintivirhe: Paikannus aikakatkaistiin.";
    else gpsStatus.textContent = "Sijaintivirhe: Paikannus epäonnistui.";
}
