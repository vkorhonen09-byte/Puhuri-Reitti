// ========================================
// TREENIREITTI PUHURI
// ========================================


// ========================================
// RASTIT JA TEHTÄVÄT
// ========================================

const tolpat = [

    {
        id: 1,

        nimi: "Puhuri - Lähtö",

        lat: 65.735366,
        lon: 24.570574,

        opastus:
            "Tervetuloa Puhuri-reitille! Nouda puhuri respasta.",

        tehtava:
            "Ota kolme rauhallista hengitystä ja valmistaudu kierrokseen.",

        liikuntaNimi:
            "Alkulämmittely – 30 sekuntia",

        liikuntaOhje:
            "1. Seiso rennosti jalat hartioiden leveydellä.\n" +
            "2. Pyöritä käsiä eteenpäin 15 sekuntia.\n" +
            "3. Vaihda suuntaa ja pyöritä taaksepäin 15 sekuntia.\n" +
            "4. Ravistele lopuksi käsiä ja hartioita."

    },

    {
        id: 2,

        nimi: "Puhuri - 2. Piste",

        lat: 65.726330,
        lon: 24.557853,

        opastus:
            "Jatka matkaa eteenpäin reittiä pitkin.",

        tehtava:
            "Pysähdy hetkeksi ja kuuntele ympäristön ääniä. Mitä kuulet?",

        liikuntaNimi:
            "Kyykyt – 15 toistoa",

        liikuntaOhje:
            "1. Aseta jalat hartioiden leveydelle.\n" +
            "2. Vie lantiota taakse ja koukista polvia.\n" +
            "3. Laskeudu hallitusti itsellesi sopivaan syvyyteen.\n" +
            "4. Nouse takaisin seisomaan.\n" +
            "5. Toista liike 15 kertaa."

    },

    {
        id: 3,

        nimi: "Puhuri - 3. Piste",

        lat: 65.728006,
        lon: 24.554334,

        opastus:
            "Seuraa opasteita ja nauti merimaisemasta.",

        tehtava:
            "Tunnustele, mistä ilmansuunnasta tuuli puhaltaa. Hengähdä hetki ja nauti maisemasta.",

        liikuntaNimi:
            "Askelkyykyt – 10 toistoa / jalka",

        liikuntaOhje:
            "1. Seiso ryhdikkäästi.\n" +
            "2. Astu toisella jalalla eteenpäin.\n" +
            "3. Koukista polvia rauhallisesti.\n" +
            "4. Ponnista takaisin alkuasentoon.\n" +
            "5. Tee 10 toistoa kummallakin jalalla."

    },

    {
        id: 4,

        nimi: "Puhuri - 4. Piste",

        lat: 65.729719,
        lon: 24.551507,

        opastus:
            "Kierros jatkuu, siirry kohti seuraavaa rastia.",

        tehtava:
            "Katso ympärillesi ja etsi kolme erilaista luonnon yksityiskohtaa.",

        liikuntaNimi:
            "Pohjenousut – 20 toistoa",

        liikuntaOhje:
            "1. Seiso tasaisella alustalla.\n" +
            "2. Pidä vartalo ryhdikkäänä.\n" +
            "3. Nouse hitaasti päkiöille.\n" +
            "4. Pysähdy hetkeksi yläasentoon.\n" +
            "5. Laske kantapäät rauhallisesti alas.\n" +
            "6. Toista 20 kertaa."

    },

    {
        id: 5,

        nimi: "Puhuri - 5. Piste",

        lat: 65.731804,
        lon: 24.551622,

        opastus:
            "Matka jatkuu eteenpäin, seuraa karttaa.",

        tehtava:
            "Pysähdy ja tarkkaile ympäröivää maisemaa. Mikä kiinnittää huomiosi?",

        liikuntaNimi:
            "Pystypunnerrus – 12 toistoa",

        liikuntaOhje:
            "1. Ota kevyet painot käsiisi.\n" +
            "2. Nosta painot hartioiden korkeudelle.\n" +
            "3. Pidä keskivartalo hallittuna.\n" +
            "4. Työnnä painot rauhallisesti ylöspäin.\n" +
            "5. Laske painot takaisin hartioiden tasolle.\n" +
            "6. Toista 12 kertaa."

    },

    {
        id: 6,

        nimi: "Puhuri - 6. Piste",

        lat: 65.730488,
        lon: 24.554391,

        opastus:
            "Kierros jatkuu eteenpäin reitillä.",

        tehtava:
            "Hengitä rauhallisesti sisään ja ulos viisi kertaa.",

        liikuntaNimi:
            "Hauiskäännöt – 15 toistoa",

        liikuntaOhje:
            "1. Seiso ryhdikkäästi painot käsissä.\n" +
            "2. Pidä kyynärpäät lähellä vartaloa.\n" +
            "3. Koukista käsiä ja nosta painoja kohti hartioita.\n" +
            "4. Laske painot hitaasti takaisin alas.\n" +
            "5. Toista 15 kertaa."

    },

    {
        id: 7,

        nimi: "Puhuri - 7. Piste",

        lat: 65.727770,
        lon: 24.558873,

        opastus:
            "Lähestytään loppua, suuntaa kohti maalia.",

        tehtava:
            "Mieti hetki, miltä kehossasi tuntuu kierroksen tässä vaiheessa.",

        liikuntaNimi:
            "Kulmasoutu – 12 toistoa",

        liikuntaOhje:
            "1. Ota kevyet painot käsiisi.\n" +
            "2. Koukista polvia hieman.\n" +
            "3. Kallista ylävartaloa eteenpäin lantiosta.\n" +
            "4. Pidä selkä neutraalissa asennossa.\n" +
            "5. Vedä puhuri rauhallisesti kohti kylkiä.\n" +
            "6. Laske puhuri hallitusti alas.\n" +
            "7. Toista 12 kertaa."

    },

    {
        id: 8,

        nimi: "Puhuri - Maali",

        lat: 65.727026,
        lon: 24.565439,

        opastus:
            "Olet saapunut maaliin! Palauta puhuri respaan.",

        tehtava:
            "Hienoa! Olet suorittanut Puhuri-reitin. Hengähdä rauhassa ja nauti onnistumisesta.",

        liikuntaNimi:
            "Loppuverryttely – 60 sekuntia",

        liikuntaOhje:
            "1. Kävele rauhallisesti paikallasi 30 sekuntia.\n" +
            "2. Ravistele käsiä ja jalkoja kevyesti.\n" +
            "3. Pyöritä hartioita rauhallisesti.\n" +
            "4. Hengitä muutaman kerran syvään.\n" +
            "5. Palauta puhuri respaan."

    }

];


// ========================================
// ASETUKSET
// ========================================

// Saapumisilmoitus 15 metrin säteellä

const REAGOINTI_ETAISYYS = 15;


// ========================================
// MUUTTUJAT
// ========================================

let nykyinenTolppaIndex = 0;

let watchId = null;

let map;
let userMarker;
let userCircle;

let reittiKaynnissa = false;
let tehtavaAuki = false;
let reittiValmis = false;

let viimeisinSijainti = null;
let gpsSaatiin = false;


// HTML-elementit

let startBtn;
let gpsStatus;
let infoCard;
let targetName;
let distanceTag;
let targetDesc;
let pingSound;

let taskModal;
let taskProgress;
let taskTitle;
let taskText;
let nextTaskBtn;

let exerciseName;
let exerciseInstructions;


// ========================================
// SOVELLUKSEN ALUSTUS
// ========================================

window.addEventListener("DOMContentLoaded", () => {

    startBtn = document.getElementById("start-gps-btn");

    gpsStatus = document.getElementById("gps-status");

    infoCard = document.getElementById("info-card");

    targetName = document.getElementById("target-name");

    distanceTag = document.getElementById("distance-tag");

    targetDesc = document.getElementById("target-desc");

    pingSound = document.getElementById("ping-sound");

    taskModal = document.getElementById("task-modal");

    taskProgress = document.getElementById("task-progress");

    taskTitle = document.getElementById("task-title");

    taskText = document.getElementById("task-text");

    nextTaskBtn = document.getElementById("next-task-btn");

    exerciseName = document.getElementById("exercise-name");

    exerciseInstructions =
        document.getElementById("exercise-instructions");


    try {

        // Leafletin tarkistus

        if (typeof L === "undefined") {

            throw new Error("Leaflet ei latautunut");

        }


        // Kartan alustus

        map = L.map("map");


        // OpenStreetMap

        L.tileLayer(

            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

            {
                maxZoom: 19,
                attribution: "© OpenStreetMap contributors"
            }

        ).addTo(map);


        // Sovitetaan rastit kartalle

        map.fitBounds(

            L.latLngBounds(

                tolpat.map(t => [
                    t.lat,
                    t.lon
                ])

            ),

            {
                padding: [45, 45]
            }

        );


        // ========================================
        // GEOJSON-REITIN LATAUS
        // ========================================

        fetch("reitti.geojson")

            .then(response => {

                if (!response.ok) {

                    throw new Error(
                        `HTTP ${response.status}`
                    );

                }

                return response.json();

            })

            .then(data => {

                const layer = L.geoJSON(data, {

                    style: {

                        color: "#003399",

                        weight: 7,

                        opacity: 0.95,

                        lineCap: "round",

                        lineJoin: "round"

                    }

                }).addTo(map);


                if (
                    !gpsSaatiin &&
                    layer.getBounds().isValid()
                ) {

                    map.fitBounds(

                        layer.getBounds(),

                        {
                            padding: [40, 40]
                        }

                    );

                }

            })

            .catch(error => {

                console.error(
                    "GeoJSON-reitin lataus epäonnistui:",
                    error
                );

                if (!reittiKaynnissa) {

                    gpsStatus.textContent =
                        "Kartta valmis, mutta reittiviiva ei latautunut.";

                }

            });


        // ========================================
        // RASTIMERKIT KARTALLE
        // ========================================

        tolpat.forEach((tolppa, index) => {

            const icon = L.divIcon({

                className: "kemi-marker",

                html: `

                    <div style="
                        background: #003399;
                        color: white;
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-weight: bold;
                        font-size: 15px;
                        border: 2px solid white;
                        box-shadow: 0 2px 6px rgba(0,0,0,0.35);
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
                    icon: icon
                }

            )

            .addTo(map)

            .bindPopup(tolppa.nimi);

        });


        gpsStatus.textContent =
            "Kartta valmis. Paina Käynnistä reitti.";


        setTimeout(() => {

            map.invalidateSize();

        }, 300);


    } catch (error) {

        console.error(
            "Kartan alustusvirhe:",
            error
        );

        gpsStatus.textContent =
            "Kartan lataus epäonnistui.";

        startBtn.disabled = true;

        return;

    }


    // Painikkeiden tapahtumat

    startBtn.addEventListener(
        "click",
        kaynnistaGPS
    );

    nextTaskBtn.addEventListener(
        "click",
        jatkaSeuraavaanRastiin
    );

});


// ========================================
// SEURAAVAN RASTIN NÄYTTÄMINEN
// ========================================

function naytaSeuraavaKohde() {

    if (reittiValmis) {
        return;
    }

    const kohde = tolpat[nykyinenTolppaIndex];

    targetName.textContent = kohde.nimi;

    targetDesc.textContent = kohde.opastus;

    infoCard.classList.remove("perilla");


    if (viimeisinSijainti) {

        const etaisyys = laskeEtaisyys(

            viimeisinSijainti.lat,

            viimeisinSijainti.lon,

            kohde.lat,

            kohde.lon

        );

        distanceTag.textContent =
            `${Math.round(etaisyys)} m`;

    } else {

        distanceTag.textContent =
            "Etsitään GPS-sijaintia...";

    }

}


// ========================================
// GPS:N KÄYNNISTÄMINEN
// ========================================

function kaynnistaGPS() {

    if (reittiKaynnissa || reittiValmis) {
        return;
    }


    if (!navigator.geolocation) {

        gpsStatus.textContent =
            "Selaimesi ei tue GPS-paikannusta.";

        return;

    }


    if (!window.isSecureContext) {

        gpsStatus.textContent =
            "GPS vaatii HTTPS-yhteyden.";

        return;

    }


    reittiKaynnissa = true;

    startBtn.disabled = true;

    startBtn.textContent =
        "🔄 Odotetaan GPS-sijaintia...";


    infoCard.classList.remove("hidden");

    naytaSeuraavaKohde();


    try {

        watchId = navigator.geolocation.watchPosition(

            paivitaReaaliaikainenSijainti,

            virheGPS,

            {

                enableHighAccuracy: true,

                timeout: 15000,

                maximumAge: 0

            }

        );

    } catch (error) {

        console.error(
            "GPS-käynnistysvirhe:",
            error
        );

        reittiKaynnissa = false;

        startBtn.disabled = false;

        startBtn.textContent =
            "🔄 Yritä uudelleen";

    }

}


// ========================================
// GPS-SIJAINNIN PÄIVITYS
// ========================================

function paivitaReaaliaikainenSijainti(position) {

    if (!reittiKaynnissa || reittiValmis) {
        return;
    }


    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    const accuracy = position.coords.accuracy;


    if (![lat, lon, accuracy].every(Number.isFinite)) {
        return;
    }


    gpsSaatiin = true;


    viimeisinSijainti = {

        lat: lat,

        lon: lon

    };


    gpsStatus.textContent =
        `GPS päällä (tarkkuus ${Math.round(accuracy)} m)`;


    startBtn.classList.add("hidden");


    // Käyttäjän sijaintimerkki

    if (!userMarker) {

        userCircle = L.circle(

            [lat, lon],

            {

                radius: accuracy,

                color: "#003399",

                fillColor: "#003399",

                fillOpacity: 0.12

            }

        ).addTo(map);


        userMarker = L.circleMarker(

            [lat, lon],

            {

                radius: 8,

                color: "#ffffff",

                weight: 3,

                fillColor: "#003399",

                fillOpacity: 1

            }

        ).addTo(map);


        map.setView(
            [lat, lon],
            16
        );

    } else {

        userMarker.setLatLng([lat, lon]);

        userCircle.setLatLng([lat, lon]);

        userCircle.setRadius(accuracy);

    }


    // Ei avata uutta tehtävää,
    // jos edellinen tehtävä on vielä auki

    if (tehtavaAuki) {
        return;
    }


    const kohde = tolpat[nykyinenTolppaIndex];


    const etaisyys = laskeEtaisyys(

        lat,

        lon,

        kohde.lat,

        kohde.lon

    );


    distanceTag.textContent =
        `${Math.round(etaisyys)} m`;


    // Rastin tunnistus 15 metrissä

    if (etaisyys <= REAGOINTI_ETAISYYS) {

        avaaRastitehtava();

    }

}


// ========================================
// RASTIN TEHTÄVÄIKKUNA
// ========================================

function avaaRastitehtava() {

    if (tehtavaAuki || reittiValmis) {
        return;
    }


    tehtavaAuki = true;


    const kohde = tolpat[nykyinenTolppaIndex];


    // Päivitetään rastikortti

    infoCard.classList.add("perilla");

    targetName.textContent =
        `📍 ${kohde.nimi}`;

    distanceTag.textContent =
        "OLET PERILLÄ!";

    targetDesc.textContent =
        "Tee rastin tehtävät omaan tahtiisi.";


    // Rastin numero

    taskProgress.textContent =
        `RASTI ${kohde.id} / ${tolpat.length}`;


    // Rastin nimi

    taskTitle.textContent =
        `📍 Olet saapunut: ${kohde.nimi}`;


    // Ympäristötehtävä

    taskText.textContent =
        kohde.tehtava;


    // ========================================
    // LIIKUNTATEHTÄVÄ
    // ========================================

    exerciseName.textContent =
        kohde.liikuntaNimi;


    exerciseInstructions.textContent =
        kohde.liikuntaOhje;


    // ========================================
    // JATKAMISPAINIKE
    // ========================================

    if (nykyinenTolppaIndex === tolpat.length - 1) {

        nextTaskBtn.textContent =
            "🏁 Päätä reitti";

    } else {

        nextTaskBtn.textContent =
            "✅ Selvä, jatketaan!";

    }


    // Näytetään tehtäväikkuna

    taskModal.classList.remove("hidden");


    nextTaskBtn.focus();


    // Värinä

    if (typeof navigator.vibrate === "function") {

        navigator.vibrate(200);

    }


    // Äänimerkki

    if (pingSound) {

        pingSound.currentTime = 0;

        pingSound.play().catch(() => {});

    }

}


// ========================================
// SEURAAVAAN RASTIIN SIIRTYMINEN
// ========================================

function jatkaSeuraavaanRastiin() {

    if (!tehtavaAuki) {
        return;
    }


    // Suljetaan tehtäväikkuna

    taskModal.classList.add("hidden");

    tehtavaAuki = false;


    // ========================================
    // VIIMEINEN RASTI
    // ========================================

    if (nykyinenTolppaIndex === tolpat.length - 1) {

        reittiValmis = true;

        reittiKaynnissa = false;


        // Lopetetaan GPS-seuranta

        if (watchId !== null) {

            navigator.geolocation.clearWatch(watchId);

        }


        watchId = null;


        targetName.textContent =
            "🏁 Reitti valmis!";


        distanceTag.textContent =
            "ONNEKSI OLKOON!";


        targetDesc.textContent =
            "Olet suorittanut koko Puhuri-reitin. Palauta painot respaan.";


        gpsStatus.textContent =
            "Reitti suoritettu.";


        infoCard.classList.add("perilla");


        return;

    }


    // ========================================
    // SEURAAVA RASTI
    // ========================================

    nykyinenTolppaIndex++;


    naytaSeuraavaKohde();

}


// ========================================
// ETÄISYYDEN LASKENTA
// ========================================

function laskeEtaisyys(lat1, lon1, lat2, lon2) {

    const R = 6371000;


    const p1 = lat1 * Math.PI / 180;

    const p2 = lat2 * Math.PI / 180;


    const dp = (lat2 - lat1) * Math.PI / 180;

    const dl = (lon2 - lon1) * Math.PI / 180;


    const a =

        Math.sin(dp / 2) ** 2 +

        Math.cos(p1) *

        Math.cos(p2) *

        Math.sin(dl / 2) ** 2;


    return R * 2 * Math.atan2(

        Math.sqrt(a),

        Math.sqrt(1 - a)

    );

}


// ========================================
// GPS-VIRHEIDEN KÄSITTELY
// ========================================

function virheGPS(error) {

    if (reittiValmis) {
        return;
    }


    const messages = {

        1:
            "Salli sijaintioikeus selaimen asetuksista.",

        2:
            "GPS-signaalia ei löytynyt. Siirry avoimempaan paikkaan.",

        3:
            "GPS-paikannus aikakatkaistiin. Odotetaan uutta sijaintia."

    };


    gpsStatus.textContent =

        messages[error.code] ||

        "GPS-paikannus epäonnistui.";


    // Jos sijaintilupa evättiin

    if (!gpsSaatiin && error.code === 1) {

        if (watchId !== null) {

            navigator.geolocation.clearWatch(watchId);

        }


        watchId = null;

        reittiKaynnissa = false;

        startBtn.disabled = false;

        startBtn.textContent =
            "🔄 Yritä uudelleen";

    }

}
