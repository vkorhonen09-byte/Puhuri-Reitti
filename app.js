// ========================================
// PUHURI - TUULIREITTI
// ========================================

const ALOITUSOHJE =
    "Valitse itsellesi sopivan painoinen Puhuri. " +
    "Tee liikkeet oman jaksamisesi mukaan. " +
    "Käytä Puhuria myös kävellessä itsellesi sopivalla tavalla " +
    "ja kokeile erilaisia liikkeitä. " +
    "Voit välillä kantaa sitä kantohihnan avulla. " +
    "Tarkista puhelin vain pysähtyneenä.";


// ========================================
// RASTIT JA TEHTÄVÄT
// ========================================

const tolpat = [
    {
        id: 1,
        nimi: "Puhuri käynnistyy!",
        lat: 65.735480,
        lon: 24.570717,

        opastus:
            "Tervetuloa Puhuri-reitille! Nouda Puhuri respasta.",

        tehtava:
            "Valmiina matkaan? Pyöräytä hartioita, " +
            "kurkota kohti taivasta ja ravistele keho hereille. " +
            "Nyt mennään!",

        liikuntaNimi: "Alkulämmittely",

        liikuntaOhje:
            "Pyöräytä hartioita, kurkota kohti taivasta " +
            "ja ravistele keho hereille.",

        kavelyOtsikko: "1 → 2 | Löydä rytmisi",

        kavelyOhje:
            "Lähde rauhallisesti liikkeelle. " +
            "Lisää vähitellen vauhtia ja löydä oma reipas rytmisi. " +
            "Miltä tuuli tuntuu kasvoillasi?"
    },

    {
        id: 2,
        nimi: "Tuulen viesti",
        lat: 65.726330,
        lon: 24.557853,

        opastus:
            "Jatka matkaa eteenpäin reittiä pitkin.",

        tehtava:
            "Tuulta ei näe, mutta sen tuntee. " +
            "Miten tunnet tuulen? Nimeä päivän tuuli!",

        liikuntaNimi: "Puhurin kyykky",

        liikuntaOhje:
            "Pidä Puhuria rinnan edessä. " +
            "Kyykkää kuin istuisit tuolin reunalle. " +
            "Nouse rauhallisesti takaisin.",

        kavelyOtsikko: "2 → 3 | Herätä voimasi",

        kavelyOhje:
            "Kävele tavallista reippaammin. " +
            "Anna askelten tihentyä ja hengityksen hieman kiihtyä. " +
            "Tunnetko tuulen vastuksen?"
    },

    {
        id: 3,
        nimi: "Horisontti",
        lat: 65.728006,
        lon: 24.554334,

        opastus:
            "Seuraa opasteita ja nauti merimaisemasta.",

        tehtava:
            "Katso kauas merelle. " +
            "Mitä kuvittelet horisontin takana odottavan? " +
            "Anna ajatusten lentää!",

        liikuntaNimi: "Puhurin pystypunnerrus",

        liikuntaOhje:
            "Pidä Puhuria hartioiden korkeudella. " +
            "Työnnä se hallitusti pään yläpuolelle " +
            "ja laske takaisin.",

        kavelyOtsikko: "3 → 4 | Tuulen aallot",

        kavelyOhje:
            "Vaihtele reipasta ja rauhallista kävelyä " +
            "kuin meren aallot. " +
            "Millaisia ääniä tuuli saa aikaan?"
    },

    {
        id: 4,
        nimi: "Kapteeni Puhuri",
        lat: 65.729719,
        lon: 24.551507,

        opastus:
            "Kierros jatkuu, siirry kohti seuraavaa rastia.",

        tehtava:
            "Tänään sinä olet kapteeni! " +
            "Minne seilaisit omalla veneelläsi " +
            "ja kenet ottaisit mukaan?",

        liikuntaNimi: "Puhurin vuoroaskel",

        liikuntaOhje:
            "Pidä Puhuria rinnan edessä. " +
            "Astu toinen jalka eteen ja työnnä samalla " +
            "Puhuri suorille käsille. " +
            "Palauta Puhuri rinnalle ja astu takaisin. " +
            "Vaihda jalkaa.",

        kavelyOtsikko: "4 → 5 | Pitkät askeleet",

        kavelyOhje:
            "Kokeile hieman pidempiä askelia. " +
            "Palaa välillä omaan luonnolliseen askelpituuteesi. " +
            "Miten tuuli liikuttaa ympäristöä?"
    },

    {
        id: 5,
        nimi: "KEMI – nappaa hetkesi!",
        lat: 65.731804,
        lon: 24.551622,

        opastus:
            "Matka jatkuu eteenpäin, seuraa karttaa.",

        tehtava:
            "Ota kuva, jossa näkyvät KEMI-kirjaimet " +
            "ja oma Puhurisi. Keksi oma Puhuri-poseeraus!",

        liikuntaNimi: "Puhurin vartalonkierto",

        liikuntaOhje:
            "Seiso tukevasti ja pidä Puhuria edessäsi " +
            "kyynärpäät koukussa. " +
            "Kierrä ylävartaloa rauhallisesti puolelta toiselle. " +
            "Pidä lantio mahdollisimman paikallaan.",

        kavelyOtsikko: "5 → 6 | Voimakkaat askeleet",

        kavelyOhje:
            "Kävele ryhdikkäästi ja ota napakoita, " +
            "hallittuja askelia. " +
            "Tuntuuko tuuli erilaiselta avoimessa " +
            "ja suojaisessa paikassa?"
    },

    {
        id: 6,
        nimi: "Aikamatka Kemiin",
        lat: 65.730488,
        lon: 24.554391,

        opastus:
            "Kierros jatkuu eteenpäin reitillä.",

        tehtava:
            "Kuvittele olevasi tässä sata vuotta sitten. " +
            "Mikä ympärilläsi olisi toisin?",

        liikuntaNimi: "Puhurin soutu",

        liikuntaOhje:
            "Koukista hieman polvia ja kallistu lonkista eteen. " +
            "Ojenna kädet alaviistoon. " +
            "Vedä Puhuri kohti napaa koukistamalla kyynärpäitä " +
            "ja ojenna kädet takaisin alaviistoon.",

        kavelyOtsikko: "6 → 7 | Tuulen puuskat",

        kavelyOhje:
            "Tihennä askelia ja lisää vauhtia. " +
            "Rauhoita sitten tahtia. " +
            "Toista oman tuntemuksesi mukaan. " +
            "Voimistuuko vai tyyntyykö tuuli?"
    },

    {
        id: 7,
        nimi: "Luonnossa",
        lat: 65.727770,
        lon: 24.558873,

        opastus:
            "Lähestytään loppua, suuntaa kohti maalia.",

        tehtava:
            "Pysähdy kuuntelemaan luonnon musiikkia. " +
            "Mitä ääniä löydät? Nimeä suosikkisi!",

        liikuntaNimi: "Puhurin sivutaivutus",

        liikuntaOhje:
            "Pidä Puhuria molemmin käsin vartalon edessä. " +
            "Taivuta ylävartaloa rauhallisesti hieman " +
            "oikealle ja vasemmalle. " +
            "Palaa aina keskelle.",

        kavelyOtsikko: "7 → 8 | Anna tuulen kuljettaa",

        kavelyOhje:
            "Hidasta vähitellen vauhtia. " +
            "Rentouta hartiat ja nauti ympäristöstä. " +
            "Mikä tuulen hetkistä jäi mieleesi?"
    },

    {
        id: 8,
        nimi: "Sinä teit sen!",
        lat: 65.727026,
        lon: 24.565439,

        opastus:
            "Olet saapunut maaliin! Palauta Puhuri respaan.",

        tehtava:
            "Tuulireitti on kuljettu! " +
            "Mikä hetki sai sinut hymyilemään? " +
            "Anna itsellesi aplodit!",

        liikuntaNimi: "Puhurin hauiskääntö",

        liikuntaOhje:
            "Pidä Puhuria vartalon edessä. " +
            "Koukista kyynärpäitä ja nosta Puhuri " +
            "kohti rintaa. Laske rauhallisesti.",

        kavelyOtsikko: "",

        kavelyOhje:
            "Hienoa, sinä teit sen! " +
            "Nähdään taas! Palauta Puhuri respaan."
    }
];


// ========================================
// ASETUKSET
// ========================================

const REAGOINTI_ETAISYYS = 15;

// Kemin alueen rajat
const KEMI_RAJAT = [
    [65.69, 24.48],
    [65.77, 24.65]
];

// Sallitaan hieman kauemmas zoomaaminen
const MIN_ZOOM = 13;

// Kartan liikkumisrajojen joustavuus
const KARTAN_JOUSTAVUUS = 0.3;

// Reitin ympärille jätettävä lisätila
const REITIN_MARGINAALI = 0.75;


// ========================================
// MUUTTUJAT
// ========================================

let nykyinenTolppaIndex = 0;
let watchId = null;

let map;
let userMarker;
let userCircle;

let reittiLayer = null;
let reittiRajat = null;

let reittiKaynnissa = false;
let tehtavaAuki = false;
let reittiValmis = false;
let gpsSaatiin = false;

let viimeisinSijainti = null;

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
// PALAUTA KOKO REITTI NÄKYVIIN
// ========================================

function palautaReittiNakyviin() {

    if (!map) {
        return;
    }

    const rajat = reittiRajat ||
        L.latLngBounds(
            tolpat.map(t => [t.lat, t.lon])
        );

    map.fitBounds(rajat, {
        padding: [40, 40],
        maxZoom: 15,
        animate: true
    });
}


// ========================================
// SOVELLUKSEN ALUSTUS
// ========================================

window.addEventListener("DOMContentLoaded", () => {

    const el = id => document.getElementById(id);

    startBtn = el("start-gps-btn");
    gpsStatus = el("gps-status");
    infoCard = el("info-card");

    targetName = el("target-name");
    distanceTag = el("distance-tag");
    targetDesc = el("target-desc");

    pingSound = el("ping-sound");

    taskModal = el("task-modal");
    taskProgress = el("task-progress");
    taskTitle = el("task-title");
    taskText = el("task-text");

    nextTaskBtn = el("next-task-btn");
    exerciseName = el("exercise-name");
    exerciseInstructions = el("exercise-instructions");

    try {

        if (typeof L === "undefined") {
            throw new Error("Leaflet ei latautunut");
        }

        // ========================================
        // SULAVAMPI KARTAN ALUSTUS
        // ========================================

        map = L.map("map", {

            maxBounds: L.latLngBounds(KEMI_RAJAT),

            maxBoundsViscosity: KARTAN_JOUSTAVUUS,

            minZoom: MIN_ZOOM,

            maxZoom: 19,

            zoomSnap: 0.5,

            zoomDelta: 0.5,

            inertia: true,

            inertiaDeceleration: 2500
        });

        // ========================================
        // OPENSTREETMAP
        // ========================================

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution: "© OpenStreetMap contributors"
            }
        ).addTo(map);

        // Alustava karttanäkymä

        map.fitBounds(
            L.latLngBounds(
                tolpat.map(t => [t.lat, t.lon])
            ),
            {
                padding: [40, 40]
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

                reittiLayer = L.geoJSON(data, {

                    style: {
                        color: "#003399",
                        weight: 7,
                        opacity: 0.95,
                        lineCap: "round",
                        lineJoin: "round"
                    }

                }).addTo(map);

                const rajat = reittiLayer.getBounds();

                if (rajat.isValid()) {

                    reittiRajat = rajat;

                    // ========================================
                    // JOUSTAVAMMAT REITTIRAJAT
                    // ========================================

                    map.setMaxBounds(
                        rajat.pad(REITIN_MARGINAALI)
                    );

                    map.options.maxBoundsViscosity =
                        KARTAN_JOUSTAVUUS;

                    // Näytetään koko reitti

                    if (!gpsSaatiin) {
                        palautaReittiNakyviin();
                    }
                }
            })

            .catch(error => {

                console.error(
                    "Reitin lataus epäonnistui:",
                    error
                );

                if (!reittiKaynnissa) {
                    gpsStatus.textContent =
                        "Kartta valmis, mutta reittiviiva ei latautunut.";
                }
            });

        // ========================================
        // RASTIMERKIT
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
                        box-shadow: 0 2px 6px rgba(0,0,0,.35);
                    ">
                        ${index + 1}
                    </div>
                `,

                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });

            L.marker(
                [tolppa.lat, tolppa.lon],
                { icon }
            )
            .addTo(map)
            .bindPopup(tolppa.nimi);
        });

        // ========================================
        // NÄYTÄ REITTI -PAINIKE
        // ========================================

        const PalautaKontrolli = L.Control.extend({

            options: {
                position: "topright"
            },

            onAdd() {

                const button = L.DomUtil.create(
                    "button",
                    "leaflet-bar"
                );

                button.type = "button";

                button.textContent =
                    "📍 Näytä reitti";

                button.title =
                    "Palauta koko Puhuri-reitti näkyviin";

                button.style.cssText = `
                    background: white;
                    border: 0;
                    border-radius: 8px;
                    padding: 10px;
                    font-weight: 700;
                    color: #003399;
                    cursor: pointer;
                    box-shadow: 0 2px 8px #0003;
                `;

                L.DomEvent.disableClickPropagation(button);

                L.DomEvent.on(
                    button,
                    "click",
                    palautaReittiNakyviin
                );

                return button;
            }
        });

        map.addControl(
            new PalautaKontrolli()
        );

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

function naytaSeuraavaKohde(kavelyOhje = "") {

    if (reittiValmis) {
        return;
    }

    const kohde = tolpat[nykyinenTolppaIndex];

    targetName.textContent = kohde.nimi;

    targetDesc.textContent = kavelyOhje
        ? `${kavelyOhje}\n\nSeuraava rasti: ${kohde.nimi}`
        : kohde.opastus;

    targetDesc.style.whiteSpace = "pre-line";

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

    targetDesc.textContent = ALOITUSOHJE;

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

        console.error(error);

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

    viimeisinSijainti = { lat, lon };

    gpsStatus.textContent =
        `GPS päällä (tarkkuus ${Math.round(accuracy)} m)`;

    startBtn.classList.add("hidden");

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
                color: "#fff",
                weight: 3,
                fillColor: "#003399",
                fillOpacity: 1
            }
        ).addTo(map);

        map.setView([lat, lon], 16);

    } else {

        userMarker.setLatLng([lat, lon]);

        userCircle.setLatLng([lat, lon]);

        userCircle.setRadius(accuracy);
    }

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

    infoCard.classList.add("perilla");

    targetName.textContent =
        `📍 ${kohde.nimi}`;

    distanceTag.textContent =
        "OLET PERILLÄ!";

    targetDesc.textContent =
        "Tee tehtävät omaan tahtiisi.";

    taskProgress.textContent =
        `RASTI ${kohde.id} / ${tolpat.length}`;

    taskTitle.textContent =
        `📍 ${kohde.nimi}`;

    taskText.textContent =
        kohde.tehtava;

    exerciseName.textContent =
        kohde.liikuntaNimi;

    exerciseInstructions.textContent =
        kohde.liikuntaOhje;

    // Seuraavan kävelyosuuden ohje

    let kavely = document.getElementById(
        "walking-instructions"
    );

    if (!kavely) {

        kavely = document.createElement("div");

        kavely.id = "walking-instructions";

        kavely.className = "walking-task";

        nextTaskBtn.parentNode.insertBefore(
            kavely,
            nextTaskBtn
        );
    }

    if (kohde.kavelyOtsikko) {

        kavely.textContent =
            `🚶 LÖYDÄ OMA RYTMISI\n` +
            `${kohde.kavelyOtsikko}\n` +
            `${kohde.kavelyOhje}`;

    } else {

        kavely.textContent =
            kohde.kavelyOhje;
    }

    kavely.style.whiteSpace = "pre-line";

    nextTaskBtn.textContent =
        nykyinenTolppaIndex === tolpat.length - 1
            ? "🏁 Päätä reitti"
            : "✅ Selvä, jatketaan!";

    taskModal.classList.remove("hidden");

    nextTaskBtn.focus();

    if (typeof navigator.vibrate === "function") {
        navigator.vibrate(200);
    }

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

    taskModal.classList.add("hidden");

    tehtavaAuki = false;

    if (nykyinenTolppaIndex === tolpat.length - 1) {

        reittiValmis = true;

        reittiKaynnissa = false;

        if (watchId !== null) {

            navigator.geolocation.clearWatch(
                watchId
            );
        }

        watchId = null;

        targetName.textContent =
            "🏁 Reitti valmis!";

        distanceTag.textContent =
            "ONNEKSI OLKOON!";

        targetDesc.textContent =
            "Hienoa, sinä teit sen! Nähdään taas! " +
            "Palauta Puhuri respaan.";

        gpsStatus.textContent =
            "Reitti suoritettu.";

        infoCard.classList.add("perilla");

        return;
    }

    const edellinen =
        tolpat[nykyinenTolppaIndex];

    nykyinenTolppaIndex++;

    naytaSeuraavaKohde(
        `${edellinen.kavelyOtsikko}\n` +
        `${edellinen.kavelyOhje}`
    );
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
        1: "Salli sijaintioikeus selaimen asetuksista.",
        2: "GPS-signaalia ei löytynyt. Siirry avoimempaan paikkaan.",
        3: "GPS-paikannus aikakatkaistiin. Odotetaan uutta sijaintia."
    };

    gpsStatus.textContent =
        messages[error.code] ||
        "GPS-paikannus epäonnistui.";

    if (error.code === 1) {

        if (watchId !== null) {

            navigator.geolocation.clearWatch(
                watchId
            );
        }

        watchId = null;

        reittiKaynnissa = false;

        startBtn.classList.remove("hidden");

        startBtn.disabled = false;

        startBtn.textContent =
            "🔄 Yritä uudelleen";
    }
}
