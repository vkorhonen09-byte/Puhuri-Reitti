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

const startBtn = document.getElementById('start-gps-btn');
const gpsStatus = document.getElementById('gps-status');
const infoCard = document.getElementById('info-card');
const targetName = document.getElementById('target-name');
const distanceTag = document.getElementById('distance-tag');
const targetDesc = document.getElementById('target-desc');
const pingSound = document.getElementById('ping-sound');

// --- VAIHE 1: Alustetaan kartta tasan KERRAN heti kun sivu latautuu ---
document.addEventListener("DOMContentLoaded", () => {
    try {
        // Luodaan kartta ja keskitetään se aluksi 1. pisteeseen Kemiin
        map = L.map('map').setView([65.726890, 24.565557], 15);
        
        // Ladataan OpenStreetMap-karttapohja
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(map);

        // Piirretään reitin 5 punaista tolppaa valmiiksi kartalle
        tolpat.forEach(tolppa => {
            let m = L.marker([tolppa.lat, tolppa.lon]).addTo(map)
                .bindPopup(`<b>${tolppa.nimi}</b>`);
            tolppaMarkerit.push(m);
        });

        gpsStatus.textContent = "Kartta valmis. Paina käynnistääksesi GPS.";
    } catch (e) {
        console.error("Kartan alkualustus epäonnistui:", e);
        gpsStatus.textContent = "Kartan latausvirhe. Päivitä sivu.";
    }
});

// --- VAIHE 2: Käynnistetään pelkkä GPS-seuranta, kun nappia painetaan ---
startBtn.addEventListener('click', () => {
    startBtn.textContent = "🔄 Käynnistetään GPS...";
    
    if ("geolocation" in navigator) {
        // Tuodaan lasinen kohdekortti näkyviin
        if (infoCard) infoCard.classList.remove('hidden');

        // Pakotetaan kartta laskemaan kokonsa uudelleen käyttöliittymän asettuessa
        setTimeout(() => { map.invalidateSize(); }, 100);

        // Käynnistetään reaaliaikainen paikkatietoseuranta
        navigator.geolocation.watchPosition(paivitaReaaliaikainenSijainti, virheGPS, {
            enableHighAccuracy: true, // Pyydetään puhelimelta tarkin mahdollinen GPS-signaali
            timeout: 15000,           // Odotetaan signaalia max 15 sekuntia
            maximumAge: 0
        });

        startBtn.style.display = 'none'; // Piilotetaan aloitusnappi
        gpsStatus.textContent = "Etsitään GPS-signaalia (mene ulos tai ikkunan lähelle)...";
    } else {
        alert("Puhelimesi selain ei tue reaaliaikaista GPS-paikannusta.");
    }
});

function paivitaReaaliaikainenSijainti(position) {
    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    gpsStatus.textContent = `GPS päällä (tarkkuus: ${Math.round(accuracy)}m)`;

    // Päivitetään käyttäjän oma sijainti (sininen pallo ja tarkkuusympyrä) kartalle
    if (!userMarker) {
        userCircle = L.circle([userLat, userLon], { radius: accuracy, color: '#3182ce', fillOpacity: 0.15 }).addTo(map);
        userMarker = L.circleMarker([userLat, userLon], { radius: 8, color: '#ffffff', fillColor: '#3182ce', fillOpacity: 1, weight: 2 }).addTo(map);
        
        // Keskitetään kartta käyttäjään heti, kun eka kunnon signaali saadaan
        map.setView([userLat, userLon], 16);
    } else {
        userMarker.setLatLng([userLat, userLon]);
        userCircle.setLatLng([userLat, userLon]);
        userCircle.setRadius(accuracy);
    }

    const kohde = tolpat[nykyinenTolppaIndex];
    const etaisyys = laskeEtaisyys(userLat, userLon, kohde.lat, kohde.lon);

    if (etaisyys <= REAGOINTI_ETAISYYS) {
        // KÄYTTÄJÄ ON SAAVUTTUNUT TOLPALLE
        infoCard.classList.add('perilla');
        targetName.textContent = `📍 ${kohde.nimi}`;
        distanceTag.textContent = "OLET PERILLÄ!";
        targetDesc.innerHTML = "<strong>🏋️ Katso tämän rastin treeniliikkeet ja ohjeet fyysisestä tolpasta edessäsi!</strong>";
        
        if (!infoCard.dataset.halytetty || infoCard.dataset.halytetty != kohde.id) {
            if ("vibrate" in navigator) navigator.vibrate(200); 
            pingSound.play().catch(e => console.log("Äänentoisto vaatii klikkauksen alussa."));
            infoCard.dataset.halytetty = kohde.id;
        }

        // Vaihdetaan kohde seuraavaan pisteeseen 8 sekunnin kuluttua
        setTimeout(() => {
            if (nykyinenTolppaIndex < tolpat.length - 1) {
                nykyinenTolppaIndex++;
            }
        }, 8000);

    } else {
        // KÄYTTÄJÄ ON MATKALLA KOHDETTA KOHTI
        infoCard.classList.remove('perilla');
        targetName.textContent = kohde.nimi;
        distanceTag.textContent = `${Math.round(etaisyys)} m`;
        targetDesc.textContent = kohde.opastus;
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
