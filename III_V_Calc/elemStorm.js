// Periodic table data up to Uranium (U, 92) with chemical series colors
const ELEMENTS_DATA = [
  { n: 1, s: "H", c: "Nonmetal" }, { n: 2, s: "He", c: "Noble Gas" },
  { n: 3, s: "Li", c: "Alkali Metal" }, { n: 4, s: "Be", c: "Alkaline Earth" },
  { n: 5, s: "B", c: "Metalloid" }, { n: 6, s: "C", c: "Nonmetal" },
  { n: 7, s: "N", c: "Nonmetal" }, { n: 8, s: "O", c: "Nonmetal" },
  { n: 9, s: "F", c: "Halogen" }, { n: 10, s: "Ne", c: "Noble Gas" },
  { n: 11, s: "Na", c: "Alkali Metal" }, { n: 12, s: "Mg", c: "Alkaline Earth" },
  { n: 13, s: "Al", c: "Post-Transition Metal" }, { n: 14, s: "Si", c: "Metalloid" },
  { n: 15, s: "P", c: "Nonmetal" }, { n: 16, s: "S", c: "Nonmetal" },
  { n: 17, s: "Cl", c: "Halogen" }, { n: 18, s: "Ar", c: "Noble Gas" },
  { n: 19, s: "K", c: "Alkali Metal" }, { n: 20, s: "Ca", c: "Alkaline Earth" },
  { n: 21, s: "Sc", c: "Transition Metal" }, { n: 22, s: "Ti", c: "Transition Metal" },
  { n: 23, s: "V", c: "Transition Metal" }, { n: 24, s: "Cr", c: "Transition Metal" },
  { n: 25, s: "Mn", c: "Transition Metal" }, { n: 26, s: "Fe", c: "Transition Metal" },
  { n: 27, s: "Co", c: "Transition Metal" }, { n: 28, s: "Ni", c: "Transition Metal" },
  { n: 29, s: "Cu", c: "Transition Metal" }, { n: 30, s: "Zn", c: "Transition Metal" },
  { n: 31, s: "Ga", c: "Post-Transition Metal" }, { n: 32, s: "Ge", c: "Metalloid" },
  { n: 33, s: "As", c: "Metalloid" }, { n: 34, s: "Se", c: "Nonmetal" },
  { n: 35, s: "Br", c: "Halogen" }, { n: 36, s: "Kr", c: "Noble Gas" },
  { n: 37, s: "Rb", c: "Alkali Metal" }, { n: 38, s: "Sr", c: "Alkaline Earth" },
  { n: 39, s: "Y", c: "Transition Metal" }, { n: 40, s: "Zr", c: "Transition Metal" },
  { n: 41, s: "Nb", c: "Transition Metal" }, { n: 42, s: "Mo", c: "Transition Metal" },
  { n: 43, s: "Tc", c: "Transition Metal" }, { n: 44, s: "Ru", c: "Transition Metal" },
  { n: 45, s: "Rh", c: "Transition Metal" }, { n: 46, s: "Pd", c: "Transition Metal" },
  { n: 47, s: "Ag", c: "Transition Metal" }, { n: 48, s: "Cd", c: "Transition Metal" },
  { n: 49, s: "In", c: "Post-Transition Metal" }, { n: 50, s: "Sn", c: "Post-Transition Metal" },
  { n: 51, s: "Sb", c: "Metalloid" }, { n: 52, s: "Te", c: "Metalloid" },
  { n: 53, s: "I", c: "Halogen" }, { n: 54, s: "Xe", c: "Noble Gas" },
  { n: 55, s: "Cs", c: "Alkali Metal" }, { n: 56, s: "Ba", c: "Alkaline Earth" },
  { n: 57, s: "La", c: "Lanthanide" }, { n: 58, s: "Ce", c: "Lanthanide" },
  { n: 59, s: "Pr", c: "Lanthanide" }, { n: 60, s: "Nd", c: "Lanthanide" },
  { n: 61, s: "Pm", c: "Lanthanide" }, { n: 62, s: "Sm", c: "Lanthanide" },
  { n: 63, s: "Eu", c: "Lanthanide" }, { n: 64, s: "Gd", c: "Lanthanide" },
  { n: 65, s: "Tb", c: "Lanthanide" }, { n: 66, s: "Dy", c: "Lanthanide" },
  { n: 67, s: "Ho", c: "Lanthanide" }, { n: 68, s: "Er", c: "Lanthanide" },
  { n: 69, s: "Tm", c: "Lanthanide" }, { n: 70, s: "Yb", c: "Lanthanide" },
  { n: 71, s: "Lu", c: "Lanthanide" }, { n: 72, s: "Hf", c: "Transition Metal" },
  { n: 73, s: "Ta", c: "Transition Metal" }, { n: 74, s: "W", c: "Transition Metal" },
  { n: 75, s: "Re", c: "Transition Metal" }, { n: 76, s: "Os", c: "Transition Metal" },
  { n: 77, s: "Ir", c: "Transition Metal" }, { n: 78, s: "Pt", c: "Transition Metal" },
  { n: 79, s: "Au", c: "Transition Metal" }, { n: 80, s: "Hg", c: "Transition Metal" },
  { n: 81, s: "Tl", c: "Post-Transition Metal" }, { n: 82, s: "Pb", c: "Post-Transition Metal" },
  { n: 83, s: "Bi", c: "Post-Transition Metal" }, { n: 84, s: "Po", c: "Metalloid" },
  { n: 85, s: "At", c: "Halogen" }, { n: 86, s: "Rn", c: "Noble Gas" },
  { n: 87, s: "Fr", c: "Alkali Metal" }, { n: 88, s: "Ra", c: "Alkaline Earth" },
  { n: 89, s: "Ac", c: "Actinide" }, { n: 90, s: "Th", c: "Actinide" },
  { n: 91, s: "Pa", c: "Actinide" }, { n: 92, s: "U", c: "Actinide" }
];

const SERIES_COLORS = {
  "Nonmetal": "#A0E0A0",
  "Noble Gas": "#C0C0FF",
  "Alkali Metal": "#FFC0C0",
  "Alkaline Earth": "#FFE0C0",
  "Metalloid": "#CCDDAA",
  "Halogen": "#FFFFC0",
  "Post-Transition Metal": "#DDAAAA",
  "Transition Metal": "#E8E8E8",
  "Lanthanide": "#FFBFFF",
  "Actinide": "#FF99CC"
};

let squares = [];
const SQUARE_SIZE = 55;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  
  // Initialize dynamic object arrays for each chemical element
  for (let item of ELEMENTS_DATA) {
    squares.push({
      num: item.n,
      symbol: item.s,
      bgColor: SERIES_COLORS[item.c] || "#FFFFFF",
      x: random(width),
      y: random(height),
      vx: random(-0.8, 0.8),
      vy: random(-0.8, 0.8),
      angle: random(360),
      vAngle: random(-0.4, 0.4)
    });
  }
}

function draw() {
  background(255); // Clear canvas to solid white base
  
  // Update state and render each element square
  for (let sq of squares) {
    // 1. Move and Rotate state parameters
    sq.x += sq.vx;
    sq.y += sq.vy;
    sq.angle += sq.vAngle;
    
    // 2. Offscreen boundaries check with smooth edge-wrapping
    let radius = (SQUARE_SIZE * Math.sqrt(2)) / 2; // Dynamic geometric margin
    if (sq.x < -radius) sq.x = width + radius;
    if (sq.x > width + radius) sq.x = -radius;
    if (sq.y < -radius) sq.y = height + radius;
    if (sq.y > height + radius) sq.y = -radius;
    
    // 3. Coordinate Transformation stack isolation
    push();
    translate(sq.x, sq.y);
    rotate(sq.angle);
    
    // Draw outer boundary container block
    rectMode(CENTER);
    stroke(0);
    strokeWeight(1.5);
    fill(sq.bgColor);
    rect(0, 0, SQUARE_SIZE, SQUARE_SIZE);
    
    // Layout geometry reference values
    let halfSize = SQUARE_SIZE / 2;
    
    // Render the micro-font text element for the Atomic Number
    noStroke();
    fill(0);
    textAlign(LEFT, TOP);
    textFont("sans-serif");
    textSize(10);
    textStyle(BOLD);
    // Nudged deep into the extreme upper left corner 
    text(sq.num, -halfSize + 4, -halfSize + 4);
    
    // Render standard Chemical Group Symbol character string
    textAlign(CENTER, CENTER);
    textSize(24); // Increased spatial size envelope matching layout instructions
    textStyle(NORMAL);
    // Position adjusted slightly lower down (+4Y units offset) from center layout origin
    text(sq.symbol, 0, 4);
    
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
