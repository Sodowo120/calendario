// =========================================================================
// CONFIGURACIÓN DE LAS 15 CARTAS (3 columnas x 5 filas)
// =========================================================================
// INSTRUCCIONES PARA PERSONALIZAR:
// - fechaDesbloqueo: Formato "AAAA-MM-DD". Empieza el 2026-12-05 y sube 1 día por carta.
// - tipoMedia: Puede ser "texto" (solo texto), "imagen" o "video".
// - urlMedia: Coloca la ruta local (ej. "fotos/foto1.jpg") o enlace de internet.
// =========================================================================

const cartasData = [
    {
        dia: 1,
        fechaDesbloqueo: "2026-12-05",
        fechaTexto: "5 de Diciembre, 2026",
        titulo: "El comienzo de todo",
        texto: "Hoy empieza esta pequeña cuenta regresiva hecha con todo mi cariño. Quiero que cada día tengas un pedacito de lo que siento por ti.",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop"
    },
    {
        dia: 2,
        fechaDesbloqueo: "2026-12-06",
        fechaTexto: "6 de Diciembre, 2026",
        titulo: "Tu sonrisa",
        texto: "No hay nada en este mundo que ilumine más mis días que verte sonreír. Gracias por existir y por hacerme tan feliz.",
        tipoMedia: "texto",
        urlMedia: ""
    },
    {
        dia: 3,
        fechaDesbloqueo: "2026-12-07",
        fechaTexto: "7 de Diciembre, 2026",
        titulo: "Un recuerdo en movimiento",
        texto: "Cada momento a tu lado se siente como una película favorita que nunca me cansaría de repetir.",
        tipoMedia: "video",
        // Puedes reemplazar este enlace por un archivo .mp4 tuyo (ej: "videos/recuerdo1.mp4")
        urlMedia: "https://assets.mixkit.co/videos/preview/mixkit-couple-walking-on-the-beach-at-sunset-1179-large.mp4"
    },
    {
        dia: 4,
        fechaDesbloqueo: "2026-12-08",
        fechaTexto: "8 de Diciembre, 2026",
        titulo: "Pequeños detalles",
        texto: "Me encanta cómo me haces reír incluso en los días más grises. Eres mi lugar seguro.",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&auto=format&fit=crop"
    },
    {
        dia: 5,
        fechaDesbloqueo: "2026-12-09",
        fechaTexto: "9 de Diciembre, 2026",
        titulo: "Lo que admiro de ti",
        texto: "Admiro tu nobleza, tu fuerza y la forma tan bonita en la que ves la vida. Nunca cambies.",
        tipoMedia: "texto",
        urlMedia: ""
    },
    {
        dia: 6,
        fechaDesbloqueo: "2026-12-10",
        fechaTexto: "10 de Diciembre, 2026",
        titulo: "Nuestras pláticas",
        texto: "Podría pasar horas hablando contigo de cualquier cosa y sentir que apenas pasaron cinco minutos.",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&auto=format&fit=crop"
    },
    {
        dia: 7,
        fechaDesbloqueo: "2026-12-11",
        fechaTexto: "11 de Diciembre, 2026",
        titulo: "Mitad del camino",
        texto: "Ya llevamos siete días abriendo cartitas, pero lo que siento por ti apenas comienza a escribirse.",
        tipoMedia: "video",
        urlMedia: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4"
    },
    {
        dia: 8,
        fechaDesbloqueo: "2026-12-12",
        fechaTexto: "12 de Diciembre, 2026",
        titulo: "Mi persona favorita",
        texto: "Si me dieran a elegir otra vez, te volvería a elegir a ti sin dudarlo ni un segundo.",
        tipoMedia: "texto",
        urlMedia: ""
    },
    {
        dia: 9,
        fechaDesbloqueo: "2026-12-13",
        fechaTexto: "13 de Diciembre, 2026",
        titulo: "Nuestros abrazos",
        texto: "Un abrazo tuyo tiene el poder de reiniciar mi mundo y quitarme cualquier preocupación.",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&auto=format&fit=crop"
    },
    {
        dia: 10,
        fechaDesbloqueo: "2026-12-14",
        fechaTexto: "14 de Diciembre, 2026",
        titulo: "Gracias por estar",
        texto: "Gracias por acompañarme, por escucharme y por ser parte fundamental de mis días.",
        tipoMedia: "texto",
        urlMedia: ""
    },
    {
        dia: 11,
        fechaDesbloqueo: "2026-12-15",
        fechaTexto: "15 de Diciembre, 2026",
        titulo: "Nuestros sueños",
        texto: "Me emociona pensar en todos los lugares que nos faltan por conocer y las metas que cumpliremos juntos.",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop"
    },
    {
        dia: 12,
        fechaDesbloqueo: "2026-12-16",
        fechaTexto: "16 de Diciembre, 2026",
        titulo: "Magia cotidiana",
        texto: "Contigo hasta ir por un café o caminar sin rumbo se convierte en el mejor plan del mundo.",
        tipoMedia: "video",
        urlMedia: "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-warm-cup-of-coffee-42934-large.mp4"
    },
    {
        dia: 13,
        fechaDesbloqueo: "2026-12-17",
        fechaTexto: "17 de Diciembre, 2026",
        titulo: "Tu mirada",
        texto: "Hay un brillo especial en tus ojos que me hace sentir en casa cada vez que me miras.",
        tipoMedia: "texto",
        urlMedia: ""
    },
    {
        dia: 14,
        fechaDesbloqueo: "2026-12-18",
        fechaTexto: "18 de Diciembre, 2026",
        titulo: "Casi el final",
        texto: "Falta muy poco para la última carta, pero quiero recordarte hoy que te quiero más de lo que las palabras alcanzan a decir.",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&auto=format&fit=crop"
    },
    {
        dia: 15,
        fechaDesbloqueo: "2026-12-19",
        fechaTexto: "19 de Diciembre, 2026",
        titulo: "Todo lo que siento",
        texto: "Llegamos al día 15. Este detalle es solo una pequeña muestra de lo inmenso que es mi cariño por ti. ¡Te quiero muchísimo!",
        tipoMedia: "imagen",
        urlMedia: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop"
    }
];

// =========================================================================
// LÓGICA DE LA APLICACIÓN
// =========================================================================

const gridCartas = document.getElementById("grid-cartas");
const modalCarta = document.getElementById("modal-carta");
const btnCerrar = document.getElementById("btn-cerrar");
const btnPrueba = document.getElementById("modo-prueba");

let modoVistaPrevia = false;

// Función para verificar si la fecha actual ya alcanzó o superó la fecha de la carta
function estaDesbloqueada(fechaString) {
    if (modoVistaPrevia) return true;

    const hoy = new Date();
    // Reiniciamos las horas de hoy a 00:00:00 para comparar solo el día calendario local
    hoy.setHours(0, 0, 0, 0);

    // Dividimos "AAAA-MM-DD" para evitar problemas de zona horaria UTC
    const [anio, mes, dia] = fechaString.split("-").map(Number);
    const fechaCarta = new Date(anio, mes - 1, dia);
    fechaCarta.setHours(0, 0, 0, 0);

    return hoy >= fechaCarta;
}

// Función que dibuja los 15 rectángulos en la pantalla
function renderizarCartas() {
    gridCartas.innerHTML = "";

    cartasData.forEach((carta) => {
        const desbloqueada = estaDesbloqueada(carta.fechaDesbloqueo);

        const divTarjeta = document.createElement("div");
        divTarjeta.classList.add("tarjeta");
        divTarjeta.classList.add(desbloqueada ? "desbloqueada" : "bloqueada");

        divTarjeta.innerHTML = `
            <span class="numero-dia">Día ${carta.dia}</span>
            <span class="etiqueta-fecha">${carta.fechaTexto}</span>
            <span class="icono-estado">${desbloqueada ? "💌" : "🔒"}</span>
        `;

        // Evento al hacer clic en el rectángulo
        divTarjeta.addEventListener("click", () => {
            if (desbloqueada) {
                abrirCarta(carta);
            } else {
                // Efecto visual de sacudida si aún no es la fecha
                divTarjeta.classList.remove("sacudir");
                void divTarjeta.offsetWidth; // Reinicia la animación
                divTarjeta.classList.add("sacudir");
                alert(`¡Aún no es tiempo! Podrás abrir esta carta a partir del ${carta.fechaTexto} 💖`);
            }
        });

        gridCartas.appendChild(divTarjeta);
    });
}

// Función para abrir la ventana modal con el contenido de la carta
function abrirCarta(carta) {
    document.getElementById("carta-titulo").textContent = carta.titulo;
    document.getElementById("carta-fecha").textContent = carta.fechaTexto;
    document.getElementById("carta-cuerpo").textContent = carta.texto;

    const contenedorMedia = document.getElementById("carta-multimedia");
    contenedorMedia.innerHTML = ""; // Limpiamos contenido anterior

    // Insertamos imagen o video según corresponda
    if (carta.tipoMedia === "imagen" && carta.urlMedia) {
        const img = document.createElement("img");
        img.src = carta.urlMedia;
        img.alt = carta.titulo;
        contenedorMedia.appendChild(img);
    } else if (carta.tipoMedia === "video" && carta.urlMedia) {
        const video = document.createElement("video");
        video.src = carta.urlMedia;
        video.controls = true;
        video.autoplay = false;
        contenedorMedia.appendChild(video);
    }

    modalCarta.classList.remove("oculto");
}

// Función para cerrar la ventana y detener cualquier video en reproducción
function cerrarCarta() {
    modalCarta.classList.add("oculto");
    const videoActivo = document.querySelector("#carta-multimedia video");
    if (videoActivo) {
        videoActivo.pause();
    }
}

// Eventos para cerrar el modal
btnCerrar.addEventListener("click", cerrarCarta);
modalCarta.addEventListener("click", (e) => {
    // Si hace clic fuera del papel (en el fondo oscuro), se cierra
    if (e.target === modalCarta) {
        cerrarCarta();
    }
});

// Botón de vista previa para probar las cartas antes de diciembre de 2026
btnPrueba.addEventListener("click", () => {
    modoVistaPrevia = !modoVistaPrevia;
    btnPrueba.textContent = modoVistaPrevia
        ? "🔓 Modo Vista Previa: ON"
        : "🔒 Modo Vista Previa: OFF";
    renderizarCartas();
});

// Iniciamos la página dibujando las tarjetas
renderizarCartas();