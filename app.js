// KÄÄNNÖSTEKSTIT SUOMEKSI JA ENGLANNIKSI
const kielet = {
    fi: {
        langBtn: "EN",
        karttaValmis: "Kartta valmis. Paina käynnistääksesi Puhuri.",
        kaynnistetaan: "🔄 Käynnistetään GPS...",
        gpsPaalla: "GPS päällä (tarkkuus: {acc}m)",
        etsitaan: "Etsitään GPS-signaalia...",
        perilla: "OLET PERILLÄ!",
        perillaDesc: "<strong>🏋️ Katso tämän rastin treeniliikkeet ja ohjeet fyysisestä tolpasta edessäsi!</strong>",
        seuraavaKohde: "Seuraava kohde",
        metria: "m",
        lupaVirhe: "Sijaintivirhe: Salli sijaintiluvat asetuksista.",
        signaaliVirhe: "Sijaintivirhe: GPS-signaalia ei löydy.",
        aikaVirhe: "Sijaintivirhe: Paikannus aikakatkaistiin.",
        yleisVirhe: "Sijaintivirhe: Paikannus epäonnistui.",
        opastus1: "Tervetuloa Puhuri-reitille! Nouda painot respasta.",
        opastus2: "Jatka matkaa eteenpäin reittiä pitkin.",
        opastus3: "Seuraa opasteita ja nauti merimaisemasta.",
        opastus4: "Kierros jatkuu, siirry kohti seuraavaa rastia.",
        opastus5: "Matka jatkuu eteenpäin, seuraa karttaa.",
        opastus6: "Kierros jatkuu kohti Sauvosaaren urheilupuistoa.",
        opastus7: "Lähestytään loppua, suuntaa kohti maalia.",
        opastus8: "Olet saapunut maaliin! Palauta painot respaan."
    },
    en: {
        langBtn: "FI",
        karttaValmis: "Map ready. Press to start Puhuri route.",
        kaynnistetaan: "🔄 Starting GPS...",
        gpsPaalla: "GPS active (accuracy: {acc}m)",
        etsitaan: "Searching for GPS signal...",
        perilla: "YOU ARE HERE!",
        perillaDesc: "<strong>🏋️ Check the exercises and instructions from the physical post in front of you!</strong>",
        seuraavaKohde: "Next destination",
        metria: "m",
        lupaVirhe: "Location error: Please allow location permissions in settings.",
        signaaliVirhe: "Location error: GPS signal not found.",
        aikaVirhe: "Location error: Location request timed out.",
        yleisVirhe: "Location error: Location failed.",
        opastus1: "Welcome to Puhuri route! Pick up weights from the reception.",
        opastus2: "Continue forward along the path.",
        opastus3: "Follow the signs and enjoy the sea view.",
        opastus4: "The loop continues, move towards the next post.",
        opastus5: "The journey continues, follow the map.",
        opastus6: "The loop continues towards Sauvosaari sports park.",
        opastus7: "Approaching the end, head towards the finish line.",
        opastus8: "You have arrived at the finish line! Return weights to reception."
    }
};

let nykyinenKieli = "fi"; // Oletuskieli

const tolpat = [
    { id: 1, nimiFi: "Puhuri - Lähtö", nimiEn: "Puhuri - Start", lat: 65.726890, lon: 24.565557 },
    { id: 2, nimiFi: "Puhuri - 2. Piste", nimiEn: "Puhuri - Post 2", lat: 65.726330, lon: 24.557853 },
    { id: 3, nimiFi: "Puhuri - 3. Piste", nimiEn: "Puhuri - Post 3", lat: 65.728006, lon: 24.554334 },
    { id: 4, nimiFi: "Puhuri - 4. Piste", nimiEn: "Puhuri - Post 4", lat: 65.729719, lon: 24.551507 },
    { id: 5, nimiFi: "Puhuri - 5. Piste", nimiEn: "Puhuri - Post 5", lat: 65.731804, lon: 24.551622 },
    { id: 6, nimiFi: "Puhuri - 6. Piste", nimiEn: "Puhuri - Post 6", lat: 65.730488, lon: 24.554391 },
    { id: 7, nimiFi: "Puhuri - 7. Piste", nimiEn: "Puhuri - Post 7", lat: 65.727770, lon: 24.558873 },
    { id: 8, nimiFi: "Puhuri - Maali", nimiEn: "Puhuri - Finish", lat: 65.727026, lon: 24.565439 }
];

let nykyinenTolppaIndex = 0;
const REAGOINTI_ETAISYYS = 10;

let map;
let userMarker;
let userCircle;
let tolppaMarkerit = [];

let startBtn, gpsStatus, infoCard, targetName, distanceTag, targetDesc, pingSound, langBtn, badgeText;

window.onload = () => {
    startBtn = document.getElementById('start-gps-btn');
    gpsStatus = document.getElementById('gps-status');
    infoCard = document.getElementById('info-card');
    targetName = document.getElementById('target-name');
    distanceTag = document.getElementById('distance-tag');
    targetDesc = document.getElementById('target-desc');
    pingSound = document.getElementById('ping-sound');
    langBtn = document.getElementById('lang-btn');
    badgeText = document.getElementById('badge-text');

    // Kielinapin kuuntelija
    if (langBtn) {
        langBtn.addEventListener('click', vaihdaKieli);
    }

    try {
        map = L.map('map').setView([65.726890, 24.565557], 15);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(map);

        tolpat.forEach((tolppa, index) => {
            let numeroIkoni = L.divIcon({
                className: 'kemi-marker',
                html: `<div style="
                    background-color: #003399; 
                    color: white; 
                    width: 30px; 
                    height: 30px; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    font-weight: bold; 
                    font-size: 14px; 
                    border: 2px solid white; 
                    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                    transform: translate(-15px, -15px);
                ">${index + 1}</div>`
            });

            let m = L.marker([tolppa.lat, tolppa.lon], { icon: numeroIkoni }).addTo(map)
                .bindPopup(`<b>${nykyinenKieli === "fi" ? tolppa.nimiFi : tolppa.nimiEn}</b>`);
            tolppaMarkerit.push(m);
        });

        setTimeout(() => { map.invalidateSize(); }, 300);

        if (gpsStatus) gpsStatus.textContent = kielet[nykyinenKieli].karttaValmis;
    } catch (e) {
        console.error("Alustusvirhe:", e);
        if (gpsStatus) gpsStatus.textContent = "Kartan latausvirhe. Päivitä sivu.";
    }

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startBtn.textContent = kielet[nykyinenKieli].kaynnistetaan;
            
            if ("geolocation" in navigator) {
                if (infoCard) infoCard.classList.remove('hidden');
                paivitaTekstitReitilla();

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

// Funktio kielen vaihtamiseen
function vaihdaKieli() {
    nykyinenKieli = nykyinenKieli === "fi" ? "en" : "fi";
    if (langBtn) langBtn.textContent = kielet[nykyinenKieli].langBtn;
    
    // Päivitetään aloitusnappi jos se on vielä näkyvissä
    if (startBtn && startBtn.style.display !== 'none') {
        startBtn.textContent = "⚡ " + (nykyinenKieli === "fi" ? "KÄYNNISTÄ REITTI" : "START ROUTE");
        if (gpsStatus) gpsStatus.textContent = kielet[nykyinenKieli].karttaValmis;
    }

    // Päivitetään popup-tekstit kartalla
    tolpat.forEach((tolppa, index) => {
        if (tolppaMarkerit[index]) {
            tolppaMarkerit[index].setPopupContent(`<b>${nykyinenKieli === "fi" ? tolppa.nimiFi : tolppa.nimiEn}</b>`);
        }
    });

    // Päivitetään näkyvillä olevat reittitekstit lennosta
    if (infoCard && !infoCard.classList.contains('hidden')) {
        paivitaTekstitReitilla();
    }
}

// Apufunktio tekstien päivittämiseen reitin aikana
function paivitaTekstitReitilla() {
    const k = kielet[nykyinenKieli];
    if (badgeText) badgeText.textContent = k.seuraavaKohde;
    
    const kohde = tolpat[nykyinenTolppaIndex];
    if (targetName) targetName.textContent = nykyinenKieli === "fi" ? kohde.nimiFi : kohde.nimiEn;
    
    if (infoCard && infoCard.classList.contains('perilla')) {
        if (distanceTag) distanceTag.textContent = k.perilla;
        if (targetDesc) targetDesc.innerHTML = k.perillaDesc;
    } else {
        if (targetDesc) targetDesc.textContent = k["opastus" + kohde.id];
    }
}

function paivitaReaaliaikainenSijainti(position) {
    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    if (gpsStatus) {
        gpsStatus.textContent = kielet[nykyinenKieli].gpsPaalla.replace("{acc}", Math.round(accuracy));
    }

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
    const k = kielet[nykyinenKieli];

    if (etaisyys <= REAGOINTI_ETAISYYS) {
        if (infoCard) infoCard.classList.add('perilla');
        if (targetName) targetName.textContent = `📍 ${nykyinenKieli === "fi" ? kohde.nimiFi : kohde.nimiEn}`;
        if (distanceTag) distanceTag.textContent = k.perilla;
        if (targetDesc) targetDesc.innerHTML = k.perillaDesc;
        
        if (!infoCard.dataset.halytetty || infoCard.dataset.halytetty != kohde.id) {
            if ("vibrate" in navigator) navigator.vibrate(200); 
            if (pingSound) pingSound.play().catch(e => console.log("Äänivirhe"));
            infoCard.dataset.halytetty = kohde.id;
        }

        setTimeout(() => {
            if (nykyinenTolppaIndex < tolpat.length - 1) {
nykyinenTolppaIndex++;
paivitaTekstitReitilla();
}
}, 8000);
} else {
if (infoCard) infoCard.classList.remove('perilla');
if (targetName) targetName.textContent = nykyinenKieli === "fi" ? kohde.nimiFi : kohde.nimiEn;
if (distanceTag) distanceTag.textContent = ${Math.round(etaisyys)} ${k.metria};
if (targetDesc) targetDesc.textContent = k["opastus" + kohde.id];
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
const k = kielet[nykyinenKieli];
if (err.code === 1) gpsStatus.textContent = k.lupaVirhe;
else if (err.code === 2) gpsStatus.textContent = k.signaaliVirhe;
else if (err.code === 3) gpsStatus.textContent = k.aikaVirhe;
else gpsStatus.textContent = k.yleisVirhe;
}
