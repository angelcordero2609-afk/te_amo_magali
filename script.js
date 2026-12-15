// 1. Control de la música de fondo
const audio = document.getElementById('musicaFondo');
const btnMusica = document.getElementById('btnMusica');

if (audio && btnMusica) {
    let reproduciendo = false;

    btnMusica.addEventListener('click', () => {
        if (!reproduciendo) {
            reproduciendo = true;
            btnMusica.textContent = '⏸️ Pausar música';

            audio.play().catch((error) => {
                if (error.name !== 'AbortError') {
                    reproduciendo = false;
                    btnMusica.textContent = '🎵 Pon música';
                    console.error('Error al reproducir:', error);
                }
            });
        } else {
            audio.pause();
            reproduciendo = false;
            btnMusica.textContent = '🎵 Pon música';
        }
    });

    audio.addEventListener('pause', () => {
        reproduciendo = false;
        btnMusica.textContent = '🎵 Pon música';
    });
}

// 2. Lógica de las 4 velas y su poema inferior
const velas = document.querySelectorAll('.vela-item');
const panelPoema = document.getElementById('panelPoema');
const tituloPoema = document.getElementById('tituloPoema');
const textoPoema = document.getElementById('textoPoema');

if (velas.length > 0 && panelPoema && tituloPoema && textoPoema) {
    const poemasPorVela = [
        {
            titulo: "Primera vela · nuestro amor eterno",
            texto: "Tal como esta vela, nuestro amor es eterno y nunca se apagará. Te amo profundamente mi niña."
        },
        {
            titulo: "Segunda vela · nuestra confianza",
            texto: "Nuestra confianza es la base de nuestro amor. Si nos tenemos confianza tal y como nos amamos, sera facil afrontar cualquier problema juntos."
        },
        {
            titulo: "Tercera vela · tu manera de amarme",
            texto: "Creeme cuando te digo que jamas en la vida senti que alguien sintiera por mi un amor tan grande y puro como el tuyo, amo cada momento juntos, cada sonrisa, cada palabra bonita, de verdad aprecio todo lo que me haz entregado, gracias mi amor, Te amo."
        },
        {
            titulo: "Cuarta vela · Lo que deseo para nosotros",
            texto: "Y aunque el tiempo pase y las circunstancias cambien, quiero que sepas que hare todo lo posible para seguir a tu lado, no importa cuan difícil sea, yo siempre estare a tu lado. Y algun dia estaremos cara a cara, viendonos y amandonos, como si fuera el primer dia, luchare por eso, Te amo."
        }
    ];

    velas.forEach((vela) => {
        vela.addEventListener('click', () => {
            const indice = Number(vela.getAttribute('data-indice'));
            const contenido = poemasPorVela[indice];

            if (!contenido) return;

            vela.classList.add('encendida');

            velas.forEach((v) => v.classList.remove('activa'));
            vela.classList.add('activa');

            panelPoema.classList.remove('visible');
            void panelPoema.offsetWidth;
            tituloPoema.textContent = contenido.titulo;
            textoPoema.textContent = contenido.texto;
            panelPoema.classList.add('visible');
        });
    });
}

// 3. Lógica de las 5 hojas verdes coleccionables en index.html
const hojas = document.querySelectorAll('.hoja-coleccionable');
const btnAccesoHojas = document.getElementById('btnAccesoHojas');
const textoEstadoHojas = document.getElementById('estadoHojas');
const claveHojas = 'hojas_recogidas_magali';

if (hojas.length > 0 && btnAccesoHojas) {
    const total = hojas.length;
    let guardadas = [];

    try {
        guardadas = JSON.parse(localStorage.getItem(claveHojas) || '[]');
    } catch (e) {
        guardadas = [];
    }

    const recogidas = new Set(Array.isArray(guardadas) ? guardadas.map(String) : []);

    const actualizarInterfazHojas = () => {
        const cantidad = recogidas.size;

        hojas.forEach((hoja) => {
            const id = hoja.getAttribute('data-hoja');
            if (recogidas.has(id)) {
                hoja.classList.add('recogida');
                hoja.setAttribute('aria-pressed', 'true');
            }
        });

        if (cantidad < total) {
            btnAccesoHojas.textContent = `Encuentra todas las hojas (${cantidad}/${total})`;
            btnAccesoHojas.classList.add('boton-bloqueado');
            btnAccesoHojas.classList.remove('boton-desbloqueado');
            btnAccesoHojas.setAttribute('aria-disabled', 'true');
            if (textoEstadoHojas && cantidad > 0) {
                textoEstadoHojas.textContent = `¡Recogiste una hoja! Llevas ${cantidad} de ${total}...`;
            }
        } else {
            btnAccesoHojas.textContent = 'Entra ahora';
            btnAccesoHojas.classList.remove('boton-bloqueado');
            btnAccesoHojas.classList.add('boton-desbloqueado');
            btnAccesoHojas.removeAttribute('aria-disabled');
            if (textoEstadoHojas) {
                textoEstadoHojas.textContent = '¡Reuniste las 5 hojas para el árbol!';
            }
        }
    };

    actualizarInterfazHojas();

    btnAccesoHojas.addEventListener('click', (evento) => {
        if (recogidas.size < total) {
            evento.preventDefault();
        }
    });

    hojas.forEach((hoja) => {
        hoja.addEventListener('click', () => {
            const id = hoja.getAttribute('data-hoja');
            if (!id || recogidas.has(id)) return;

            recogidas.add(id);
            try {
                localStorage.setItem(claveHojas, JSON.stringify([...recogidas]));
            } catch (e) {
                // Ignora si el almacenamiento local no está disponible
            }
            actualizarInterfazHojas();
        });
    });
}

// 4. Sincronizar hojas iluminadas en el árbol de fragmentos.html
const hojasArbol = document.querySelectorAll('.hoja-arbol');
const resumenHojasArbol = document.getElementById('resumenHojasArbol');

if (hojasArbol.length > 0) {
    let recogidasIds = [];
    try {
        recogidasIds = JSON.parse(localStorage.getItem(claveHojas) || '[]').map(String);
    } catch (e) {
        recogidasIds = [];
    }

    hojasArbol.forEach((hojaSvg, idx) => {
        const numero = String(idx + 1);
        if (recogidasIds.includes(numero)) {
            hojaSvg.classList.add('hoja-arbol-activa');
        }
    });

    if (resumenHojasArbol) {
        const totalRecogidas = recogidasIds.length;
        if (totalRecogidas >= 5) {
            resumenHojasArbol.textContent = 'Reuniste las 5 hojas y todas brillan en el árbol. Tal como los árboles me gustaria crecer a tu lado y que nuestro amor llegue a ser tan lonjevo como el arbol mas antiguo del mundo.';
        } else if (totalRecogidas > 0) {
            resumenHojasArbol.textContent = `Has reunido ${totalRecogidas} de 5 hojas en el árbol. Sigue explorando la página principal para encender las que faltan.`;
        }
    }
}

// 5. Nota del árbol alternable ("Leer otra hoja") con animación de salida y entrada
const btnCambiarNotaArbol = document.getElementById('btnCambiarNotaArbol');
const textoNotaArbol = document.getElementById('textoNotaArbol');

if (btnCambiarNotaArbol && textoNotaArbol) {
    const notasArbol = [
        'A veces no hace falta decirlo todo en grande; basta con saber que aquí hay un espacio tranquilo pensado solo para ti.',
        'Como las hojas que cambian con el viento, está bien tener días distintos; aquí siempre tienes un lugar suave para volver.',
        'Me gusta lo que construimos día a día, sin prisa y con cariño real.',
        'Si hoy traes la cabeza cargada, respira un poco: no tienes que poder con todo de golpe.'
    ];
    let indiceNota = 0;
    let animandoNota = false;

    btnCambiarNotaArbol.addEventListener('click', () => {
        if (animandoNota) return;
        animandoNota = true;

        textoNotaArbol.classList.remove('entrando');
        textoNotaArbol.classList.add('saliendo');

        setTimeout(() => {
            indiceNota = (indiceNota + 1) % notasArbol.length;
            textoNotaArbol.textContent = notasArbol[indiceNota];

            textoNotaArbol.classList.remove('saliendo');
            void textoNotaArbol.offsetWidth;
            textoNotaArbol.classList.add('entrando');

            setTimeout(() => {
                textoNotaArbol.classList.remove('entrando');
                animandoNota = false;
            }, 350);
        }, 260);
    });
}

// 6. Descarga de nota en imagen .jpg con fondo verde bonito y texto encima
const notaLibre = document.getElementById('notaLibre');
const btnDescargarJpg = document.getElementById('btnDescargarJpg');
const btnSoltarNota = document.getElementById('btnSoltarNota');
const estadoEscritura = document.getElementById('estadoEscritura');

const dibujarHojaDecorativa = (ctx, x, y, escala, angulo, color) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angulo);
    ctx.scale(escala, escala);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.bezierCurveTo(22, -16, 24, 10, 0, 24);
    ctx.bezierCurveTo(-24, 10, -22, -16, 0, -24);
    ctx.fill();
    ctx.restore();
};

if (notaLibre && btnDescargarJpg && btnSoltarNota) {
    btnDescargarJpg.addEventListener('click', () => {
        const contenido = notaLibre.value.trim();
        if (!contenido) {
            if (estadoEscritura) {
                estadoEscritura.textContent = 'Escribe algo primero antes de descargar la imagen.';
            }
            return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = 900;
        canvas.height = 1160;
        const ctx = canvas.getContext('2d');

        // Fondo degradado verde bosque
        const fondo = ctx.createLinearGradient(0, 0, 0, canvas.height);
        fondo.addColorStop(0, '#cfe6d8');
        fondo.addColorStop(0.55, '#e8f4ec');
        fondo.addColorStop(1, '#d7ebe0');
        ctx.fillStyle = fondo;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Hojas decorativas en las esquinas
        dibujarHojaDecorativa(ctx, 115, 110, 1.35, -0.55, 'rgba(79, 138, 102, 0.28)');
        dibujarHojaDecorativa(ctx, 795, 125, 1.2, 0.65, 'rgba(79, 138, 102, 0.24)');
        dibujarHojaDecorativa(ctx, 125, 1045, 1.25, 0.45, 'rgba(63, 122, 86, 0.22)');
        dibujarHojaDecorativa(ctx, 785, 1035, 1.4, -0.5, 'rgba(63, 122, 86, 0.26)');

        // Marco tipo tarjeta / libreta verde
        ctx.fillStyle = '#fbfdfb';
        ctx.strokeStyle = '#9ec4ac';
        ctx.lineWidth = 4;
        ctx.fillRect(68, 72, canvas.width - 136, canvas.height - 144);
        ctx.strokeRect(68, 72, canvas.width - 136, canvas.height - 144);

        // Barra superior verde
        ctx.fillStyle = '#457d5b';
        ctx.fillRect(68, 72, canvas.width - 136, 14);

        // Encabezado
        ctx.fillStyle = '#3f7a56';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('RINCÓN DEL BOSQUE · MAGALI', 112, 138);

        ctx.fillStyle = '#1a3325';
        ctx.font = 'bold 38px Georgia, serif';
        ctx.fillText('Una nota para recordar', 112, 186);

        // Línea divisoria sutil
        ctx.strokeStyle = '#cfe3d7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(112, 214);
        ctx.lineTo(canvas.width - 112, 214);
        ctx.stroke();

        // Texto escrito por ella
        ctx.fillStyle = '#254030';
        ctx.font = 'italic 27px Georgia, serif';
        const maxAncho = canvas.width - 224;
        const interlineado = 42;
        let y = 268;

        const parrafos = contenido.split('\n');
        for (const parrafo of parrafos) {
            const palabras = parrafo.split(' ');
            let linea = '';

            for (const palabra of palabras) {
                const prueba = linea ? `${linea} ${palabra}` : palabra;
                if (ctx.measureText(prueba).width > maxAncho && linea) {
                    if (y <= canvas.height - 140) {
                        ctx.fillText(linea, 112, y);
                    }
                    linea = palabra;
                    y += interlineado;
                } else {
                    linea = prueba;
                }
            }
            if (y <= canvas.height - 140) {
                ctx.fillText(linea, 112, y);
            }
            y += interlineado * 1.25;
        }

        // Pie de la imagen
        ctx.fillStyle = '#557a64';
        ctx.font = '20px sans-serif';
        ctx.fillText('Hecho en nuestro rincón verde', 112, canvas.height - 105);

        const enlace = document.createElement('a');
        enlace.href = canvas.toDataURL('image/jpeg', 0.92);
        enlace.download = 'nota-magali.jpg';
        document.body.appendChild(enlace);
        enlace.click();
        document.body.removeChild(enlace);

        if (estadoEscritura) {
            estadoEscritura.textContent = 'Se descargó tu imagen .jpg con el texto.';
        }
    });

    btnSoltarNota.addEventListener('click', () => {
        notaLibre.value = '';
        if (estadoEscritura) {
            estadoEscritura.textContent = 'Listo, se borró el texto.';
        }
    });
}