// Analiza el texto local y presenta los recuentos en la tabla.
const letrasDePalabra = "a-zñáéíóúü";

function contarCoincidencias(texto, expresion) {
  return (texto.match(expresion) || []).length;
}

function contarLiteral(texto, literal) {
  // Los límites usan las mismas letras admitidas para definir una palabra.
  const limites = `[^${letrasDePalabra}]`;
  const expresion = new RegExp(`(?:^|${limites})${literal}(?![${letrasDePalabra}])`, "gi");
  return contarCoincidencias(texto, expresion);
}

function mostrarRecuento(id, valor) {
  document.getElementById(id).textContent = valor.toLocaleString("es");
}

async function analizarTexto() {
  const estado = document.getElementById("estado");

  try {
    const respuesta = await fetch("lazarillo_limpio.txt");
    if (!respuesta.ok) {
      throw new Error(`No se pudo cargar el texto (HTTP ${respuesta.status}).`);
    }

    const texto = await respuesta.text();
    const palabras = contarCoincidencias(texto, new RegExp(`[${letrasDePalabra}]+`, "gi"));
    const vocales = contarCoincidencias(texto, /[aeiouáéíóúü]/gi);
    const consonantes = contarCoincidencias(texto, /[bcdfghjklmnñpqrstvwxyz]/gi);

    mostrarRecuento("palabras", palabras);
    mostrarRecuento("vocales", vocales);
    mostrarRecuento("consonantes", consonantes);
    mostrarRecuento("lazaro", contarLiteral(texto, "Lázaro"));
    mostrarRecuento("ciego", contarLiteral(texto, "ciego"));
    mostrarRecuento("clerigo", contarLiteral(texto, "clérigo"));
    mostrarRecuento("arcipreste", contarLiteral(texto, "arcipreste"));

    const mencionesMiMujer = contarCoincidencias(
      texto,
      new RegExp(`(?:^|[^${letrasDePalabra}])mi[ \\r\\n]+mujer(?![${letrasDePalabra}])`, "gi")
    );
    mostrarRecuento("mi-mujer", mencionesMiMujer);
    estado.textContent = "Análisis completado correctamente.";
  } catch (error) {
    estado.textContent = `No se pudo completar el análisis: ${error.message}`;
  }
}

const raiz = document.documentElement;
let tamanoTexto = 100;

document.getElementById("aumentar-texto").addEventListener("click", () => {
  tamanoTexto = Math.min(tamanoTexto + 10, 150);
  raiz.style.fontSize = `${tamanoTexto}%`;
});

document.getElementById("reducir-texto").addEventListener("click", () => {
  tamanoTexto = Math.max(tamanoTexto - 10, 80);
  raiz.style.fontSize = `${tamanoTexto}%`;
});

document.getElementById("alternar-contraste").addEventListener("click", (evento) => {
  const altoContraste = raiz.classList.toggle("alto-contraste");
  evento.currentTarget.setAttribute("aria-pressed", String(altoContraste));
});

document.getElementById("restablecer").addEventListener("click", () => {
  tamanoTexto = 100;
  raiz.style.fontSize = "";
  raiz.classList.remove("alto-contraste");
  document.getElementById("alternar-contraste").setAttribute("aria-pressed", "false");
});

analizarTexto();
