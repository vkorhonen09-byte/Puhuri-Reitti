// 📍 REITTISI TOLPAT JA NIIDEN GPS-KOORDINAATIT
// Voit muuttaa koordinaatteja (lat ja lon) tarpeen mukaan.
const tolpat = [
    {
        id: 1,
        nimi: "Puhuri - Aloitustolppa (Lumilinna)",
        lat: 65.7228, 
        lon: 24.5510,
        opastus: "Hae painot respasta ja valmistaudu aloittamaan Puhuri-reitti."
    },
    {
        id: 2,
        nimi: "Puhuri - Rantatolppa (Mansikkanokka)",
        lat: 65.7205,
        lon: 24.5535,
        opastus: "Seuraa rantatietä etelään päin."
    },
    {
        id: 3,
        nimi: "Puhuri - Sauvosaaren urheilukenttä",
        lat: 65.7235,
        lon: 24.5580,
        opastus: "Suuntaa kohti Sauvosaaren urheilupuistoa."
    }
];

let nykyinenTolppaIndex = 0;
const REAGOINTI_ETAISYYS = 10; // Ääni ja tärinä aktivoituvat 10 metrin säteellä tolpasta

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

startBtn.addEventListener('click', () => {
    if ("geolocation" in navigator) {
        startBtn.textContent = "🔄 Paikannetaan...";
        
        // Alustetaan kartta Kemin alueelle alustavasti
        map = L.map('map').setView([65.7228, 24.5510], 15);
        
        // Ladataan ilmaiset karttapohjat
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(map);

        // Piirretään tolpat valmiiksi kartalle punaisina merkkeinä
        tolpat.forEach(tolppa => {
            let m = L.marker([tolppa.lat, tolppa.lon]).addTo(map)
                .bindPopup(`<b>${tolppa.nimi}</b>`);
            tolppaMarkerit.push(m);
        });

        // Käynnistetään jatkuva ja tarkka GPS-seuranta
        navigator.geolocation.watchPosition(paivitaReaaliaikainenSijainti, virheGPS, {
            enableHighAccuracy: true,
            maximumAge: 0
        });
        
        startBtn.style.display = 'none';
    } else {
        alert("Puhelimesi selain ei tue GPS-paikannusta.");
    }
});

function paivitaReaaliaikainenSijainti(position) {
    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    gpsStatus.textContent = `GPS käytössä (tarkkuus: ${Math.round(accuracy)}m)`;

    // Päivitetään käyttäjän oma sijainti (sininen pallo) kartalle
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
    
    // Lasketaan matka puhelimen ja kohdetolpan välillä
    const etaisyys = laskeEtaisyys(userLat, userLon, kohde.lat, kohde.lon);

    if (etaisyys <= REAGOINTI_ETAISYYS) {
        // KÄYTTÄJÄ ON SAAVUTTUNUT TOLPALLE
        infoCard.classList.add('perilla');
        targetName.textContent = `📍 ${kohde.nimi}`;
        distanceTag.textContent = "OLET PERILLÄ!";
        targetDesc.innerHTML = "<strong>🏋️ Katso tämän rastin treeniliikkeet ja ohjeet fyysisestä tolpasta edessäsi!</strong>";
        
        // Aktivoidaan tärinä ja ääni vain kerran per tolppa
        if (!infoCard.dataset.halytetty || infoCard.dataset.halytetty != kohde.id) {
            if ("vibrate" in navigator) navigator.vibrate(200); 
            pingSound.play().catch(e => console.log("Äänen toisto vaatii käyttäjän interaktion alussa."));
            infoCard.dataset.halytetty = kohde.id;
        }

        // Siirretään kohdistus automaattisesti seuraavaan tolppaan reitillä lyhyen viiveen jälkeen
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

// Haversine-kaava etäisyyden laskemiseen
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
    gpsStatus.textContent = `Sijaintivirhe. Varmistathan, että laitteen GPS on aktiivinen ja selaimesi saa käyttää paikkatietoa.`;
}