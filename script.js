const preguntas = [
    {
        texto: "¿Qué usarías para que brille otra vez?",
        imagen: "assets/img/cocina_sucia.png",
        imagen_victoria: "assets/img/cocina_limpia.png",
        descripcion: "BrillaMax Ultra es un lavaloza con alto poder limpiador. Ideal para tu cocina.",
        opciones: [
            { texto: "Jabón PureFoam", imagen: "assets/img/purefoam-jabon.svg", correcta: false },
            { texto: "SuaveTouch suavizante", imagen: "assets/img/suavetouch.svg", correcta: false },
            { texto: "BrillaMax Ultra", imagen: "assets/img/brillamax-ultra.svg", correcta: true }
        ]
    },
    {
        texto: "¿Qué protege tu piel aquí?",
        imagen: "assets/img/hombre_insolado.png",
        imagen_victoria: "assets/img/hombre_playa.png",
        descripcion: "¡Bien hecho!, SolShield protege sin excusas",
        opciones: [
            { texto: "BrillaMax Ultra", imagen: "assets/img/brillamax-ultra.svg", correcta: false},
            { texto: "Bloqueador SolShield", imagen: "assets/img/solshield.svg", correcta: true },
            { texto: "Jabón PureFoam", imagen: "assets/img/purefoam-jabon.svg", correcta: false  }
        ]
    },
    {
        texto: "¿Cuál producto cuida su pelito después del baño?",
        imagen: "assets/img/bebe.png",
        imagen_victoria: "assets/img/bebe.png",
        descripcion: "¡Eres un maestro del cuidado!",
        opciones: [
            { texto: "BabySoft Care", imagen: "assets/img/babysoft-care.svg", correcta: true },
            { texto: "Shampoo PureFoam", imagen: "assets/img/purefoam-shampoo.svg", correcta: false},
            { texto: "BrillaMax Ultra", imagen: "assets/img/brillamax-ultra.svg", correcta: false},
        ]
    }
    // Agrega más preguntas aquí
];

let indiceActual = 0;
let puntaje = 0;

const preguntaContainer = document.getElementById("pregunta-container");
const resultadoContainer = document.getElementById("resultado-container");
const btnReiniciar = document.getElementById("btn-reiniciar");
const efectoBrillo = document.getElementById("efecto-brillo");

function iniciarJuego() {
    indiceActual = 0;
    puntaje = 0;
    mostrarPregunta();
    document.getElementById("btn-inicio").style.display = "none"
}

function mostrarPregunta() {
    // efectoBrillo.classList.remove("show");
    resultadoContainer.innerHTML = "";
    if (indiceActual < preguntas.length) {
        const pregunta = preguntas[indiceActual];
        preguntaContainer.innerHTML = `
        <p class="texto-pregunta">${pregunta.texto}</p>
        <img src="${pregunta.imagen}" alt="Producto Sucio" class="imagen-pregunta mb-3">
    `;

        const opcionesHTML = pregunta.opciones.map((opcion, i) => `
        <div class="opcion-contenedor">
            <img src="${opcion.imagen}" alt="${opcion.texto}" class="btn-opcion" data-indice="${i}">
            <p class="descripcion-opcion mt-2">${opcion.texto}</p>
        </div>
    `).join('');

        preguntaContainer.innerHTML += `<div class="opciones">${opcionesHTML}</div>`;
    } else {
        mostrarFinalDelJuego();
        document.getElementById("audio-victoria").play();
    }
}

function mostrarEfectoBrillo(elementoPadre) {
    // Creamos el div dinámico
    const efectoBrillo = document.createElement("div");
    efectoBrillo.className = "efecto-brillo";
    

    // Creamos la imagen de brillo
    const imgBrillo = document.createElement("img");
    imgBrillo.src = "assets/img/efecto-brillo.gif";
    imgBrillo.alt = "Efecto de victoria";
    imgBrillo.className = "gif-brillo";

    // Insertamos la imagen al contenedor
    efectoBrillo.appendChild(imgBrillo);

    // Aseguramos que el padre tenga posición relativa o absoluta
    elementoPadre.style.position = "relative";  // Si no está ya definido

    // Lo agregamos al contenedor de la opción seleccionada
    elementoPadre.appendChild(efectoBrillo);

}


document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-opcion")) {
        const indice = parseInt(e.target.dataset.indice);
        const pregunta = preguntas[indiceActual];
        const opcionSeleccionada = pregunta.opciones[indice];

        // Reproducir sonido según acierto
        const audioAcierto = document.getElementById("audio-acierto");
        const audioError = document.getElementById("audio-error");
        if (opcionSeleccionada.correcta) {
            puntaje++;
            indiceActual++
            // efectoBrillo.classList.add("show");
            preguntaContainer.innerHTML = `
                <p class="texto-pregunta">${pregunta.texto}</p>
                <img src="${pregunta.imagen_victoria}" alt="Producto Sucio" class="imagen-pregunta mb-3">
            `
            mostrarEfectoBrillo(preguntaContainer)
            resultadoContainer.innerHTML = `
                        <div class="correcta">
                            <img src="${opcionSeleccionada.imagen}" alt="${opcionSeleccionada.texto}" class="respuesta-correcta">
                            <p class="descripcion-correcta mt-3">
                                "${pregunta.descripcion}"
                            </p>
                            <button id="btn-continuar" class="btn-inicio" onclick="mostrarPregunta()" >Continuar</button>
                        </div>
                    `;
            audioAcierto.play();
        } else {
            preguntaContainer.innerHTML = `
        <p class="texto-pregunta">${pregunta.texto}</p>
        <img src="${pregunta.imagen}" alt="Producto Sucio" class="imagen-pregunta mb-3">
    `;
            resultadoContainer.innerHTML = `
                        <div class="incorrecta">
                            ¡Inténtalo otra vez!
                        </div>
                    `;
            audioError.play();

            setTimeout(() => {
                mostrarPregunta();
            }, 2000);
        }
    }


});

function mostrarFinalDelJuego() {
    preguntaContainer.innerHTML = `
        <h3>🎉 ¡Juego finalizado!</h3>
        <p>Tu puntaje: ${puntaje} / ${preguntas.length}</p>
    `;

    resultadoContainer.innerHTML = `
        <div class="text-info">
            Gracias por jugar. Ahora conoces mejor qué producto usar en cada situación.
        </div>
    `;
    document.getElementById("btn-reiniciar").style.display = "block";
}

btnReiniciar.addEventListener("click", () => {
    indiceActual = 0;
    puntaje = 0;
    resultadoContainer.innerHTML = "";
    document.querySelector(".opciones").style.display = "flex";
    document.getElementById("btn-reiniciar").style.display = "none";;
    mostrarPregunta();
});