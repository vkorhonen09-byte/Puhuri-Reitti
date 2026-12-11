:root {
    --brand: #003399;
    --ink: #0f172a;
    --muted: #475569;
    --shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;

    font-family:
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        Roboto,
        Helvetica,
        sans-serif;

    -webkit-tap-highlight-color: transparent;
}

html,
body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #f1f5f9;
}

/* KARTTA */

#map {
    position: absolute;
    inset: 0;

    width: 100%;
    height: 100vh;
    height: 100dvh;

    z-index: 0;
}

/* KÄYTTÖLIITTYMÄ */

#app-overlay {
    position: absolute;
    inset: 0;
    z-index: 10;

    pointer-events: none;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    padding: 16px;

    padding-top: max(
        16px,
        env(safe-area-inset-top)
    );

    padding-bottom: max(
        16px,
        env(safe-area-inset-bottom)
    );
}

.glass-panel,
button {
    pointer-events: auto;
}

.glass-panel {
    background: #ffffff;

    border: 2px solid #e2e8f0;
    border-radius: 24px;

    padding: 18px;

    box-shadow: var(--shadow);

    width: 100%;
    max-width: 400px;

    margin: 0 auto;
}

/* YLÄPANEELI */

header {
    text-align: center;
    border-top: 5px solid var(--brand);
}

header h1 {
    color: var(--brand);

    font-size: 1.4rem;
    font-weight: 800;

    margin-top: 4px;
}

#gps-status {
    margin-top: 4px;

    color: var(--muted);

    font-size: 0.8rem;
    font-weight: 500;
}

/* ALAPANEELI */

main {
    width: 100%;
    max-width: 400px;

    margin: 0 auto;

    display: flex;
    flex-direction: column;

    gap: 12px;

    max-height: 52vh;
    overflow-y: auto;
}

/* PAINIKKEET */

.action-btn {
    width: 100%;

    border: 0;
    border-radius: 20px;

    padding: 18px;

    cursor: pointer;

    font-size: 1.1rem;
    font-weight: 700;

    color: #ffffff;

    background: linear-gradient(
        135deg,
        #0044cc,
        #002266
    );

    box-shadow:
        0 6px 15px rgba(0, 51, 153, 0.3);

    transition:
        transform 0.2s,
        filter 0.2s;
}

.action-btn:active {
    transform: scale(0.97);
}

.action-btn:disabled {
    opacity: 0.65;
    cursor: wait;
}

@media (hover: hover) {
    .action-btn:hover:not(:disabled) {
        filter: brightness(1.05);
    }
}

button:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 3px;
}

/* RASTIKORTTI */

.status-badge {
    display: inline-block;

    padding: 4px 10px;

    border-radius: 999px;

    font-size: 0.75rem;
    font-weight: 700;

    color: var(--brand);

    background: rgba(0, 51, 153, 0.1);

    margin-bottom: 6px;
}

#target-name {
    font-size: 1.2rem;
    font-weight: 800;

    color: var(--ink);
}

.distance-display {
    margin: 10px 0;
    text-align: center;
}

#distance-tag {
    font-size: clamp(1.5rem, 7vw, 3rem);

    font-weight: 900;

    color: var(--brand);
}

#target-desc {
    line-height: 1.4;
    color: var(--muted);
}

.hidden {
    display: none !important;
}

/* PERILLÄ-TILA */

.perilla {
    border-color: #22c55e !important;
    background: #f0fff4 !important;
}

.perilla .status-badge {
    color: #15803d;
    background: rgba(34, 197, 94, 0.1);
}

.perilla #distance-tag {
    color: #15803d;
}

/* LEAFLET */

.leaflet-top.leaflet-left {
    top: 110px;
    left: 16px;
}

.leaflet-bar {
    border: none !important;
    box-shadow: var(--shadow) !important;
}

/* TEHTÄVÄIKKUNA */

.modal {
    position: fixed;
    inset: 0;

    z-index: 1000;

    background: rgba(15, 23, 42, 0.65);

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 16px;

    overflow-y: auto;
}

.task-panel {
    width: 100%;
    max-width: 430px;

    max-height: calc(100dvh - 32px);
    overflow-y: auto;

    background: #ffffff;

    border-radius: 24px;

    padding: 24px;

    box-shadow:
        0 20px 60px rgba(0, 0, 0, 0.3);

    color: var(--ink);
}

.task-progress {
    font-size: 0.8rem;
    font-weight: 800;

    letter-spacing: 0.08em;

    color: #15803d;

    margin-bottom: 8px;
}

.task-panel h2 {
    font-size: 1.45rem;
    margin-bottom: 18px;
}

.task-panel h3 {
    color: #166534;

    font-size: 1rem;

    margin-bottom: 8px;
}

#task-text {
    line-height: 1.55;
    margin-bottom: 16px;
}

/* FYYSISEN TOLPAN OHJE */

.physical-task {
    padding: 14px;

    border-radius: 16px;

    background: #eff6ff;

    color: #1e3a8a;

    margin-bottom: 18px;

    line-height: 1.5;
}

.physical-task p {
    margin-top: 6px;
}

/* PIENET NÄYTÖT */

@media (max-height: 620px) {

    .task-panel {
        padding: 16px;
    }

    .leaflet-top.leaflet-left {
        top: 95px;
    }

}
