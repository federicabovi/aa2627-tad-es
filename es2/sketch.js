// Quadro: Max Bill, "Geometric Composition", 1990
// Fonte: https://www.plazzart.com/en_GB/buy/contemporary-art/max-bill-geometric-composition-1990-signed-screenprint-492924
//
// Regola cromatica:
// La composizione utilizza quattro colori principali: magenta, ciano, giallo e arancione.
// I colori sono distribuiti in fasce triangolari, che si irradiano da quattro punti di convergenza.
// Ogni ventaglio è diviso in 6 spicchi.
// La geometria si modifica attraverso la posizione del mouse.
// Un clic genera una variazione casuale di tonalità.

// Parametri principali

let dimensione = 600;
let margine = 0;

let palette = [];

// Gestione dell'interazione

let attesaFotogrammi = 30;
let prossimoClickFrame = 30;

// Variazione cromatica condivisa

let variazioneTono = 0;

// Limiti della variazione cromatica

let variazioneMinima = -20;
let variazioneMassima = 20;

// Movimento geometrico

let ampiezzaMovimento = 25;
let movimento = 0;

// Palette originale HSB

let coloriOriginali = [
  [322, 82, 78],  // Magenta
  [192, 100, 78],  // Ciano
  [46, 95, 91],  // Giallo
  [17, 90, 91]  // Arancione
];

function setup() {

  createCanvas(dimensione, dimensione);

  colorMode(HSB, 360, 100, 100);

  frameRate(30);

  aggiornaPalette();

}

function draw() {

  background(0, 0, 100);

  // Gestione del cursore

  if (frameCount >= prossimoClickFrame) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }

  // Coordinate principali

  let x0 = margine;
  let y0 = margine;

  let x1 = dimensione - margine;
  let y1 = dimensione - margine;

  let cx = dimensione / 2;
  let cy = dimensione / 2;

  // Movimento geometrico in base alla posizione del mouse

  if (
    mouseX >= 0 &&
    mouseX <= width &&
    mouseY >= 0 &&
    mouseY <= height
  ) {

    movimento = map(
      dist(mouseX, mouseY, cx, cy),
      0,
      dimensione / 2,
      ampiezzaMovimento,
      0
    );

    movimento = constrain(
      movimento,
      0,
      ampiezzaMovimento
    );

  } else {

    movimento = 0;

  }

  // Punti di convergenza

  let alto = [cx, y0];
  let destra = [x1, cy];
  let basso = [cx, y1];
  let sinistra = [x0, cy];

  // Quadrante superiore sinistro

  ventaglio(
    alto,
    [
      [x0, y0],
      [x0, y0 + 100 + movimento],
      [x0, y0 + 200 - movimento],
      [x0, cy],
      [x0 + 100 + movimento, cy],
      [x0 + 200 - movimento, cy],
      [cx, cy]
    ],
    [0, 1, 2, 3, 0, 1]
  );

  // Quadrante superiore destro

  ventaglio(
    destra,
    [
      [x1, y0],
      [x1 - 100 - movimento, y0],
      [x1 - 200 + movimento, y0],
      [cx, y0],
      [cx, y0 + 100 + movimento],
      [cx, y0 + 200 - movimento],
      [cx, cy]
    ],
    [3, 0, 1, 2, 3, 0]
  );

  // Quadrante inferiore destro

  ventaglio(
    basso,
    [
      [x1, y1],
      [x1, y1 - 100 - movimento],
      [x1, y1 - 200 + movimento],
      [x1, cy],
      [x1 - 100 - movimento, cy],
      [x1 - 200 + movimento, cy],
      [cx, cy]
    ],
    [2, 3, 0, 1, 2, 3]
  );

  // Quadrante inferiore sinistro

  ventaglio(
    sinistra,
    [
      [x0, y1],
      [x0 + 100 + movimento, y1],
      [x0 + 200 - movimento, y1],
      [cx, y1],
      [cx, y1 - 100 - movimento],
      [cx, y1 - 200 + movimento],
      [cx, cy]
    ],
    [1, 2, 3, 0, 1, 2]
  );

}

// Funzione per disegnare le fasce triangolari

function ventaglio(punto, confine, ordineColori) {

  for (let i = 0; i < 6; i++) {

    let colore = palette[ordineColori[i]];

    fill(colore);

    noStroke();

    beginShape();

    vertex(punto[0], punto[1]);

    vertex(confine[i][0], confine[i][1]);

    vertex(confine[i + 1][0], confine[i + 1][1]);

    endShape(CLOSE);

  }

}

// Funzione per aggiornare la palette

function aggiornaPalette() {

  palette = [];

  for (let i = 0; i < coloriOriginali.length; i++) {

    let tono = coloriOriginali[i][0] + variazioneTono;

    let colore = color(
      (tono + 360) % 360,
      coloriOriginali[i][1],
      coloriOriginali[i][2]
    );

    palette.push(colore);

  }

}

// Interazione: clic del mouse

function mousePressed() {

  if (
    mouseX >= 0 &&
    mouseX <= width &&
    mouseY >= 0 &&
    mouseY <= height &&
    frameCount >= prossimoClickFrame
  ) {

    // Genera una variazione casuale condivisa

    variazioneTono = random(
      variazioneMinima,
      variazioneMassima
    );

    aggiornaPalette();

    // Avvia il tempo di attesa

    prossimoClickFrame = frameCount + attesaFotogrammi;

  }

}