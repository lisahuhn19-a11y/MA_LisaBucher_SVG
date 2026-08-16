// JS Code MA Lisa Bucher V1
// Zeichenfläche mit Path und Variabeln

// SVG-Namensraum definieren
const svgNS = "http://www.w3.org/2000/svg";

// Groesse der SVG Zeichnungsfläche
const svgWidth = 100;
const svgHeight = 100;

// Zeichenfläche erstellen
const svg = document.createElementNS(svgNS, "svg");
svg.setAttribute("width", svgWidth);
svg.setAttribute("height", svgHeight);
svg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);

// Path-Element erstellen
const path = document.createElementNS(svgNS, "path");

// Styling des Paths
path.setAttribute("stroke", "#e024bd");
path.setAttribute("stroke-width", "1");
path.setAttribute("fill", "none");
path.setAttribute("stroke-linecap", "round");

// Path in das SVG-Element einfügen
svg.appendChild(path);

// Path anhand von Variabeln neu zeichnen
function updatePath() {
    // Werte aus HTML-Inputfelder auslesen und in Zahlen umwandeln
    const nackenTailleR = Number(document.getElementById("Nacken-Taille hinten").value) || 42;
    const schulterTailleR = Number(document.getElementById("Schulter-Taille hinten").value) || 44.5;
    const nackenTailleV = Number(document.getElementById("Nacken-Taille vorne").value) || 42;
    const schulterTailleV = Number(document.getElementById("Schulter-Taille vorne").value) || 44.5;
    const brustTaille = Number(document.getElementById("Brust-Taille").value) || 19;
    const brustBrust = Number(document.getElementById("Brust-Brust").value) || 19;
    const brustumfang = Number(document.getElementById("Brustumfang").value) || 93;
    const taillenumfang = Number(document.getElementById("Taillenumfang").value) || 72.5;
    const schulterbreite = Number(document.getElementById("Schulterbreite").value) || 38;
    const schulternaht = Number(document.getElementById("Schulternaht").value) || 12.5;
    const schulterwinkel = Number(document.getElementById("Schulterwinkel").value) || 3.5;

    const hilfsmassRuecken = 12.5 // noch abhängig machen
    const taillenumfangNeu = taillenumfang + 1.3 || 73.5;
    const brustumfangNeu = brustumfang + 3.8 || 96.5;
    const abnaeherR1 = 3 // hier noch abhängig von anderen Massen machen
    const schulterpunkt = Math.sqrt(schulternaht**2 - schulterwinkel**2)
    const abnaeherR2 = abnaeherR1/2
    const abnaeherR2spitze = schulterbreite/4 // noch schöner berechnen

    const pathData = `M 0 ${schulterTailleR - nackenTailleR} L 0 ${schulterTailleR} L ${brustBrust/2-abnaeherR1/2} ${schulterTailleR} 
    L ${brustBrust/2} ${schulterTailleR-brustTaille} L ${brustBrust/2 + abnaeherR1/2} ${schulterTailleR} L ${taillenumfangNeu/4 - 0.6 + abnaeherR1} ${schulterTailleR}
    L ${brustumfang/4 - 0.6} ${schulterTailleR-brustTaille}
    M 0 ${schulterTailleR - nackenTailleR} Q ${schulterbreite/2 - schulterpunkt} ${schulterwinkel}, ${schulterbreite/2 - schulterpunkt} 0
    L ${schulterbreite/2} ${schulterwinkel} Q ${schulterbreite/2-0.75} ${hilfsmassRuecken/2 - 0.5}, ${schulterbreite/2 - 1} ${hilfsmassRuecken - abnaeherR2/2}
    L ${abnaeherR2spitze} ${hilfsmassRuecken} L ${schulterbreite/2 - 1} ${hilfsmassRuecken + abnaeherR2/2} 
    Q ${schulterbreite/2-schulterwinkel} ${brustTaille*1.25}, ${brustumfang/4 - 0.6} ${schulterTailleR-brustTaille}`;
    path.setAttribute("d", pathData);
}

// 4. Sobald das DOM geladen ist, das SVG in die HTML-Seite einbetten
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("svg-container");
    if (container) {
        container.appendChild(svg);
    }

    const inputs = document.querySelectorAll("input[type='number']");
    inputs.forEach(input => {
        input.addEventListener("input", updatePath);
    });
    updatePath();
});