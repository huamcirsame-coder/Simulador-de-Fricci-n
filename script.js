document.addEventListener("DOMContentLoaded", () => {
    const masa = document.getElementById("masa");
    const masaRange = document.getElementById("masaRange");

    const angulo = document.getElementById("angulo");
    const anguloRange = document.getElementById("anguloRange");

    const mu = document.getElementById("mu");
    const muRange = document.getElementById("muRange");

    const muK = document.getElementById("muK");
    const muKRange = document.getElementById("muKRange");

    const planeta = document.getElementById("planeta");
    const superficie = document.getElementById("superficie");
    const objeto = document.getElementById("objeto");
    const modoObjetivo = document.getElementById("modoObjetivo");

    const plano = document.getElementById("plano");
    const objetoVisual = document.getElementById("objetoVisual");
    const objetoContenedor = document.getElementById("objetoContenedor");
    const objetoIncognitaBadge = document.getElementById("objetoIncognitaBadge");
    const chipSuperficieEscena = document.getElementById("chipSuperficieEscena");
    const escenario = document.querySelector(".escenario");

    const aguja = document.getElementById("aguja");
    const anguloDisplay = document.getElementById("anguloDisplay");
    const etiquetaExperimento = document.getElementById("etiquetaExperimento");

    const estadoTexto = document.getElementById("estadoTexto");
    const estadoDetalle = document.getElementById("estadoDetalle");
    const indicadorColor = document.getElementById("indicadorColor");

    const nivelRiesgo = document.getElementById("nivelRiesgo");
    const riesgoTexto = document.getElementById("riesgoTexto");

    const pesoTxt = document.getElementById("peso");
    const normalTxt = document.getElementById("normal");
    const paralelaTxt = document.getElementById("paralela");
    const friccionTxt = document.getElementById("friccion");
    const anguloCriticoTxt = document.getElementById("anguloCritico");
    const muExperimentalTxt = document.getElementById("muExperimental");
    const aceleracionTxt = document.getElementById("aceleracion");
    const velocidadTxt = document.getElementById("velocidadTxt");
    const cronometroTxt = document.getElementById("cronometro");

    const ecuacionFpValores = document.getElementById("ecuacionFpValores");
    const ecuacionFfValores = document.getElementById("ecuacionFfValores");
    const ecuacionAcValores = document.getElementById("ecuacionAcValores");
    const ecuacionAValores = document.getElementById("ecuacionAValores");

    const tablaComparativa = document.getElementById("tablaComparativa");
    const thetaMedido = document.getElementById("thetaMedido");
    const muMedido = document.getElementById("muMedido");
    const errorMedido = document.getElementById("errorMedido");
    const ayudaGrafico = document.getElementById("ayudaGrafico");

    const iniciar = document.getElementById("iniciar");
    const pausar = document.getElementById("pausar");
    const btnRegistrarMedicion = document.getElementById("btnRegistrarMedicion");
    const reiniciarDeslizamiento = document.getElementById("reiniciarDeslizamiento");
    const reiniciar = document.getElementById("reiniciar");

    const btnSol = document.getElementById("btnSol");
    const btnLluvia = document.getElementById("btnLluvia");
    const btnNieve = document.getElementById("btnNieve");

    const btnDescargarCSV = document.getElementById("btnDescargarCSV");
    const btnDescargarPNG = document.getElementById("btnDescargarPNG");
    const btnLimpiarTabla = document.getElementById("btnLimpiarTabla");

    const btnUsuario = document.getElementById("btnUsuario");
    const btnInfo = document.getElementById("btnInfo");
    const btnCopa = document.getElementById("btnCopa");
    const btnConfig = document.getElementById("btnConfig");

    const modalLogin = document.getElementById("modalLogin");
    const modalInfo = document.getElementById("modalInfo");
    const modalCopa = document.getElementById("modalCopa");
    const modalConfig = document.getElementById("modalConfig");

    const cerrarInfo = document.getElementById("cerrarInfo");
    const cerrarCopa = document.getElementById("cerrarCopa");
    const cerrarConfig = document.getElementById("cerrarConfig");

    const btnIniciarSesion = document.getElementById("btnIniciarSesion");
    const txtCorreo = document.getElementById("txtCorreo");
    const txtContacto = document.getElementById("txtContacto");
    const txtPassword = document.getElementById("txtPassword");
    const saludoUsuario = document.getElementById("saludoUsuario");
    const errorNombre = document.getElementById("errorNombre");

    const btnAplicarConfig = document.getElementById("btnAplicarConfig");
    const chkEfectos = document.getElementById("chkEfectos");
    const chkAltoContraste = document.getElementById("chkAltoContraste");
    const tamTexto = document.getElementById("tamTexto");

    const textoReto = document.getElementById("textoReto");
    const respuestaUsuario = document.getElementById("respuestaUsuario");
    const unidadReto = document.getElementById("unidadReto");
    const btnVerificarReto = document.getElementById("btnVerificarReto");
    const feedbackReto = document.getElementById("feedbackReto");
    const puntosActuales = document.getElementById("puntosActuales");
    const historialRetos = document.getElementById("historialRetos");

    let g = 9.81;
    let m = 50;
    let theta = 0;

    let muS = 0.45;
    let muCinetico = 0.35;

    let factorClima = 1.0;
    let tipoClimaActual = "sol";

    let velocidad = 0;
    let tiempoFisico = 0;
    let distancia = 0;
    let aceleracionActual = 0;

    let simulando = false;
    let animacion = null;
    let ultimaMarcaTiempo = null;

    let despX = 0;
    let mediciones = [];

    let thetaCriticoMedido = null;
    let muSExperimental = null;
    let errorExperimental = null;

    let simulacionRealizada = false;
    let medicionRealizada = false;

    let puntos = 0;
    let respuestaCorrectaReto = 0;
    let tipoRetoActual = "theta";

    let audioCtx = null;
    let ruidoRoceSource = null;
    let ruidoRoceGain = null;
    let ruidoRoceFilter = null;

    const imagenesObjetos = {
        caja: "assets/caja.png",
        persona: "assets/persona.png",
        barril: "assets/barril.png",
        bicicleta: "assets/bicicleta.png",
        auto: "assets/auto.png",
        incognita: "assets/objeto incógnita.png"
    };

    const masasPorDefecto = {
        caja: 50,
        persona: 70,
        barril: 80,
        bicicleta: 15,
        auto: 1200,
        incognita: 45
    };

    const texturasSuperficies = {
        asfalto: "assets/asfalto.jpg",
        cesped: "assets/cesped.jpg",
        arena: "assets/arena.jpg",
        hielo: "assets/hielo.jpg",
        madera: "assets/madera.jpg"
    };

    const fondosClima = {
        sol: "assets/fondo-montañas.jpg",
        lluvia: "assets/fondo-lluvia.jpg",
        nieve: "assets/fondo-nieve.jpg"
    };

    const nombresSuperficie = {
        asfalto: "Asfalto seco",
        cesped: "Césped",
        arena: "Arena",
        hielo: "Hielo",
        madera: "Madera"
    };

    function rad(grados) {
        return grados * Math.PI / 180;
    }

    function deg(radianes) {
        return radianes * 180 / Math.PI;
    }

    function clamp(valor, min, max) {
        return Math.max(min, Math.min(max, valor));
    }

    function numeroSeguro(valor, defecto) {
        const n = parseFloat(valor);
        return Number.isFinite(n) ? n : defecto;
    }

    function tanGrados(grados) {
        return Math.tan(rad(grados));
    }

    function calcularErrorPorcentual(valorExperimental, valorTeorico) {
        if (valorTeorico === 0) return 0;
        return Math.abs((valorExperimental - valorTeorico) / valorTeorico) * 100;
    }

    function obtenerAudioCtx() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }

        return audioCtx;
    }

    function sonidoCorto(tipo = "click") {
        if (chkEfectos && !chkEfectos.checked) return;

        try {
            const ctx = obtenerAudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            const ahora = ctx.currentTime;

            if (tipo === "click") {
                osc.type = "sine";
                osc.frequency.setValueAtTime(520, ahora);
                osc.frequency.exponentialRampToValueAtTime(720, ahora + 0.05);
                gain.gain.setValueAtTime(0.0001, ahora);
                gain.gain.exponentialRampToValueAtTime(0.06, ahora + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.12);
                osc.start(ahora);
                osc.stop(ahora + 0.13);
            }

            if (tipo === "alerta") {
                osc.type = "triangle";
                osc.frequency.setValueAtTime(660, ahora);
                osc.frequency.exponentialRampToValueAtTime(980, ahora + 0.12);
                gain.gain.setValueAtTime(0.0001, ahora);
                gain.gain.exponentialRampToValueAtTime(0.07, ahora + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.23);
                osc.start(ahora);
                osc.stop(ahora + 0.24);
            }

            if (tipo === "reinicio") {
                osc.type = "sine";
                osc.frequency.setValueAtTime(360, ahora);
                osc.frequency.exponentialRampToValueAtTime(780, ahora + 0.18);
                gain.gain.setValueAtTime(0.0001, ahora);
                gain.gain.exponentialRampToValueAtTime(0.065, ahora + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.24);
                osc.start(ahora);
                osc.stop(ahora + 0.25);
            }

            if (tipo === "ok") {
                osc.type = "sine";
                osc.frequency.setValueAtTime(640, ahora);
                osc.frequency.setValueAtTime(840, ahora + 0.08);
                gain.gain.setValueAtTime(0.0001, ahora);
                gain.gain.exponentialRampToValueAtTime(0.055, ahora + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.22);
                osc.start(ahora);
                osc.stop(ahora + 0.24);
            }
        } catch (error) {
            console.warn("Audio no disponible:", error);
        }
    }

    function crearBufferRuido(ctx, duracion = 1.2) {
        const bufferSize = ctx.sampleRate * duracion;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        return buffer;
    }

    function iniciarSonidoRoce() {
        if (chkEfectos && !chkEfectos.checked) return;
        if (ruidoRoceSource) return;

        try {
            const ctx = obtenerAudioCtx();

            ruidoRoceSource = ctx.createBufferSource();
            ruidoRoceGain = ctx.createGain();
            ruidoRoceFilter = ctx.createBiquadFilter();

            ruidoRoceSource.buffer = crearBufferRuido(ctx);
            ruidoRoceSource.loop = true;

            ruidoRoceFilter.type = "bandpass";

            if (tipoClimaActual === "sol") {
                ruidoRoceFilter.frequency.value = 450;
                ruidoRoceFilter.Q.value = 0.8;
                ruidoRoceGain.gain.value = 0.035;
            }

            if (tipoClimaActual === "lluvia") {
                ruidoRoceFilter.frequency.value = 620;
                ruidoRoceFilter.Q.value = 0.6;
                ruidoRoceGain.gain.value = 0.045;
            }

            if (tipoClimaActual === "nieve") {
                ruidoRoceFilter.frequency.value = 250;
                ruidoRoceFilter.Q.value = 0.9;
                ruidoRoceGain.gain.value = 0.028;
            }

            ruidoRoceSource.connect(ruidoRoceFilter);
            ruidoRoceFilter.connect(ruidoRoceGain);
            ruidoRoceGain.connect(ctx.destination);
            ruidoRoceSource.start();
        } catch (error) {
            console.warn("No se pudo iniciar sonido de roce:", error);
        }
    }

    function detenerSonidoRoce() {
        if (ruidoRoceSource) {
            try {
                ruidoRoceSource.stop();
            } catch (error) {
                console.warn(error);
            }
        }

        ruidoRoceSource = null;
        ruidoRoceGain = null;
        ruidoRoceFilter = null;
    }

    function obtenerDatosSuperficie() {
        const opcion = superficie.options[superficie.selectedIndex];

        const muBase = numeroSeguro(opcion.dataset.mus, 0.45);
        const muKBase = numeroSeguro(opcion.dataset.muk, 0.35);

        return {
            nombre: nombresSuperficie[superficie.value] || opcion.textContent.trim(),
            muS: clamp(muBase * factorClima, 0.01, 2),
            muK: clamp(muKBase * factorClima, 0, 2)
        };
    }

    function datosLiberados() {
        return modoObjetivo.value === "libre" || medicionRealizada;
    }

    function actualizarChipSuperficie() {
        if (!chipSuperficieEscena) return;

        const datos = obtenerDatosSuperficie();
        chipSuperficieEscena.textContent = `Superficie: ${datos.nombre}`;
    }

    function actualizarTexturaPlano() {
        const valor = superficie.value;

        if (texturasSuperficies[valor] && plano) {
            plano.style.backgroundImage = `url("${texturasSuperficies[valor]}")`;
            plano.style.backgroundSize = "cover";
            plano.style.backgroundPosition = "center";
            plano.style.backgroundRepeat = "repeat";
            plano.dataset.superficie = valor;
        }
    }

    function actualizarFondoClima() {
        if (!escenario) return;

        if (fondosClima[tipoClimaActual]) {
            escenario.style.backgroundImage = `url("${fondosClima[tipoClimaActual]}")`;
        }
    }

    function cargarImagenConRespaldo(img, rutas, indice = 0) {
        if (!img || indice >= rutas.length) return;

        img.onerror = () => {
            cargarImagenConRespaldo(img, rutas, indice + 1);
        };

        img.src = rutas[indice];
    }

    function actualizarObjetoVisual() {
        const tipo = objeto.value;

        if (!objetoVisual) return;

        if (tipo === "incognita") {
            objetoVisual.alt = "Masa incógnita";

            if (objetoIncognitaBadge) {
                objetoIncognitaBadge.style.display = "flex";
            }

            cargarImagenConRespaldo(objetoVisual, [
                "assets/objeto incógnita.png",
                "assets/caja.png"
            ]);
        } else {
            objetoVisual.alt = `Objeto ${tipo}`;

            if (objetoIncognitaBadge) {
                objetoIncognitaBadge.style.display = "none";
            }

            cargarImagenConRespaldo(objetoVisual, [
                imagenesObjetos[tipo] || "assets/caja.png",
                "assets/caja.png"
            ]);
        }
    }

    function actualizarMuDesdeSuperficie() {
        const datos = obtenerDatosSuperficie();

        mu.value = datos.muS.toFixed(2);
        muRange.value = datos.muS.toFixed(2);

        muK.value = datos.muK.toFixed(2);
        muKRange.value = datos.muK.toFixed(2);
    }

    function ocultarOMostrarTarjetasMu() {
        const cardMuS = document.querySelector(".card-mu");
        const cardMuK = document.querySelector(".card-muk");

        if (modoObjetivo.value === "hallarMu") {
            if (cardMuS) cardMuS.style.display = "none";
            if (cardMuK) cardMuK.style.display = "none";
        } else {
            if (cardMuS) cardMuS.style.display = "";
            if (cardMuK) cardMuK.style.display = "";
        }
    }
    function actualizarControlMasa() {
    const esIncognita = objeto.value === "incognita";

    masa.disabled = !esIncognita;
    masaRange.disabled = !esIncognita;

    if (!esIncognita) {
        const masaFija = masasPorDefecto[objeto.value] || 50;
        masa.value = masaFija;
        masaRange.value = masaFija;
    }
}

    function obtenerValores() {
        g = numeroSeguro(planeta.value, 9.81);

if (objeto.value === "incognita") {
    m = clamp(numeroSeguro(masa.value, 45), 0.1, 2000);
} else {
    m = masasPorDefecto[objeto.value] || 50;
    masa.value = m;
    masaRange.value = m;
}

theta = clamp(numeroSeguro(angulo.value, 0), 0, 90);

        if (modoObjetivo.value === "hallarMu") {
            actualizarMuDesdeSuperficie();
            mu.disabled = true;
            muRange.disabled = true;
        } else {
            mu.disabled = false;
            muRange.disabled = false;
        }

        muS = clamp(numeroSeguro(mu.value, 0.45), 0.01, 2);
        muCinetico = clamp(numeroSeguro(muK.value, 0.35), 0, 2);

        if (muCinetico >= muS) {
            muCinetico = muS * 0.8;
            muK.value = muCinetico.toFixed(2);
            muKRange.value = muCinetico.toFixed(2);
        }

        masa.value = m;
        masaRange.value = m;

        angulo.value = theta;
        anguloRange.value = theta;

        mu.value = muS.toFixed(2);
        muRange.value = muS.toFixed(2);
    }

    function calcularFisica() {
        obtenerValores();

        const r = rad(theta);

        const W = m * g;
        const N = W * Math.cos(r);
        const Fp = W * Math.sin(r);

        const FfMax = muS * N;
        const Fk = muCinetico * N;

        const thetaCritico = deg(Math.atan(muS));

        let estado = "ESTABLE";
        let estadoCSS = "estable";
        let detalle = "El objeto permanece en reposo.";
        let aceleracion = 0;
        let friccionActual = Fp;

        const margenCritico = 0.5;

        if (theta < thetaCritico - margenCritico) {
            estado = "ESTABLE";
            estadoCSS = "estable";
            detalle = "El objeto permanece en reposo.";
            aceleracion = 0;
            friccionActual = Fp;
        } else if (theta <= thetaCritico + margenCritico) {
            estado = "CRÍTICO";
            estadoCSS = "critico";
            detalle = "El objeto está cerca de iniciar el deslizamiento.";
            aceleracion = 0;
            friccionActual = FfMax;
        } else {
            estado = "DESLIZANDO";
            estadoCSS = "desliza";
            detalle = "El objeto empezó a deslizar; actúa la fricción cinética.";
            aceleracion = Math.max(0, g * (Math.sin(r) - muCinetico * Math.cos(r)));
            friccionActual = Fk;
        }

        return {
            W,
            N,
            Fp,
            FfMax,
            Fk,
            friccionActual,
            thetaCritico,
            aceleracion,
            estado,
            estadoCSS,
            detalle
        };
    }

    function ponerPanelEnEspera() {
        pesoTxt.textContent = "Por calcular";
        normalTxt.textContent = "Por calcular";
        paralelaTxt.textContent = "Por calcular";
        friccionTxt.textContent = "Por calcular";
        anguloCriticoTxt.textContent = "No revelado";
        muExperimentalTxt.textContent = "Sin registrar";
        aceleracionTxt.textContent = "0.00 m/s²";
        velocidadTxt.textContent = "0.00 m/s";
        cronometroTxt.textContent = "0.00 s";

        ecuacionFpValores.textContent = "Ejecute la simulación para ver el cálculo.";
        ecuacionFfValores.textContent = "Ejecute la simulación para ver el cálculo.";
        ecuacionAcValores.textContent = "Registre mediciones para hallar μs.";
        ecuacionAValores.textContent = "Se calculará cuando el objeto deslice.";
    }

    const ctxGrafico = document.getElementById("grafico").getContext("2d");

    const graficoFriccion = new Chart(ctxGrafico, {
        type: "line",
        data: {
            labels: [],
            datasets: [
                {
                    label: "Fp = m·g·sen(θ)",
                    data: [],
                    borderColor: "#ba68c8",
                    backgroundColor: "#ba68c8",
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.25
                },
                {
                    label: "Ff máx. = μs·N",
                    data: [],
                    borderColor: "#00e676",
                    backgroundColor: "#00e676",
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.25
                },
                {
                    label: "Medición",
                    data: [],
                    borderColor: "#ffb300",
                    backgroundColor: "#ffb300",
                    pointRadius: 5,
                    showLine: false
                },
                {
                    label: "Ángulo crítico válido",
                    data: [],
                    borderColor: "#e53935",
                    backgroundColor: "#e53935",
                    pointRadius: 6,
                    showLine: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: "#ffffff",
                        boxWidth: 12,
                        font: {
                            size: 10,
                            weight: "bold"
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const y = context.parsed.y;
                            if (y === null || typeof y === "undefined") return "";
                            return `${context.dataset.label}: ${y.toFixed(2)} N`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: "rgba(255,255,255,0.07)"
                    },
                    ticks: {
                        color: "#ffffff",
                        maxRotation: 55,
                        minRotation: 55
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: "rgba(255,255,255,0.07)"
                    },
                    ticks: {
                        color: "#ffffff"
                    }
                }
            }
        }
    });

    function limpiarGraficoVisual() {
        graficoFriccion.data.labels = [];
        graficoFriccion.data.datasets.forEach((dataset) => {
            dataset.data = [];
        });
        graficoFriccion.update();
    }

    function actualizarGrafico(W, muSActual, thetaActual, thetaCritico) {
        const labels = [];
        const dataFp = [];
        const dataFfMax = [];
        const dataActual = [];
        const dataCritico = [];

        const thetaActualRedondeado = Math.round(thetaActual / 2) * 2;
        const thetaCriticoRedondeado = Math.round(thetaCritico / 2) * 2;

        for (let a = 0; a <= 90; a += 2) {
            const r = rad(a);
            const fp = W * Math.sin(r);
            const n = W * Math.cos(r);
            const ffMax = muSActual * n;

            labels.push(`${a}°`);
            dataFp.push(fp);
            dataFfMax.push(ffMax);
            dataActual.push(a === thetaActualRedondeado ? fp : null);

            if (thetaCriticoMedido !== null || modoObjetivo.value === "libre") {
                dataCritico.push(a === thetaCriticoRedondeado ? fp : null);
            } else {
                dataCritico.push(null);
            }
        }

        graficoFriccion.data.labels = labels;
        graficoFriccion.data.datasets[0].data = dataFp;
        graficoFriccion.data.datasets[1].data = dataFfMax;
        graficoFriccion.data.datasets[2].data = dataActual;
        graficoFriccion.data.datasets[3].data = dataCritico;

        graficoFriccion.update();
    }

    function actualizarVectores(fisica) {
        const vN = document.getElementById("vNormal");
        const vFriccion = document.getElementById("vFriccion");
        const vParalela = document.getElementById("vParalela");
        const vPeso = document.getElementById("vPeso");

        const maxFuerza = Math.max(fisica.W, fisica.N, fisica.Fp, fisica.FfMax, 10);

        if (vN) vN.style.height = `${(fisica.N / maxFuerza) * 80 + 20}px`;
        if (vFriccion) vFriccion.style.height = `${(fisica.friccionActual / maxFuerza) * 80 + 20}px`;
        if (vParalela) vParalela.style.height = `${(fisica.Fp / maxFuerza) * 80 + 20}px`;

        if (vPeso) {
            vPeso.style.height = `${(fisica.W / maxFuerza) * 70 + 24}px`;
            vPeso.style.transform = `rotate(${theta}deg)`;
        }
    }

    function actualizarEcuaciones(fisica) {
        if (!datosLiberados() && modoObjetivo.value === "hallarMu") {
            ecuacionFpValores.textContent = "Cálculo reservado hasta registrar una medición.";
            ecuacionFfValores.textContent = "Cálculo reservado hasta registrar una medición.";
            ecuacionAcValores.textContent = "El coeficiente experimental válido se mostrará al registrar estado crítico o deslizante.";
            ecuacionAValores.textContent = "La aceleración se reportará cuando el objeto deslice.";
            return;
        }

        ecuacionFpValores.textContent =
            `Fp = ${m.toFixed(1)} × ${g.toFixed(2)} × sen(${theta.toFixed(1)}°) = ${fisica.Fp.toFixed(2)} N`;

        ecuacionFfValores.textContent =
            `Ff máx. = μs × N = ${muS.toFixed(2)} × ${fisica.N.toFixed(2)} = ${fisica.FfMax.toFixed(2)} N`;

        if (thetaCriticoMedido !== null && muSExperimental !== null) {
            ecuacionAcValores.textContent =
                `μs exp. = tan(${thetaCriticoMedido.toFixed(2)}°) = ${muSExperimental.toFixed(3)}`;
        } else if (medicionRealizada) {
            ecuacionAcValores.textContent =
                "Medición preliminar registrada. Aún no se alcanzó el ángulo crítico.";
        } else if (modoObjetivo.value === "libre") {
            ecuacionAcValores.textContent =
                `θc = arctan(${muS.toFixed(2)}) = ${fisica.thetaCritico.toFixed(2)}°`;
        } else {
            ecuacionAcValores.textContent =
                "Registre mediciones para hallar μs.";
        }

        if (fisica.estado === "DESLIZANDO") {
            ecuacionAValores.textContent =
                `a = ${g.toFixed(2)}[sen(${theta.toFixed(1)}°) - ${muCinetico.toFixed(2)}cos(${theta.toFixed(1)}°)] = ${fisica.aceleracion.toFixed(2)} m/s²`;
        } else {
            ecuacionAValores.textContent = "a = 0, porque aún no hay deslizamiento.";
        }

        if (window.MathJax && window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise().catch(() => {});
        }
    }

    function actualizarResumenExperimental() {
        thetaMedido.textContent = thetaCriticoMedido !== null ? `${thetaCriticoMedido.toFixed(2)}°` : "Sin registrar";
        muMedido.textContent = muSExperimental !== null ? muSExperimental.toFixed(3) : "Sin registrar";
        errorMedido.textContent = errorExperimental !== null ? `${errorExperimental.toFixed(2)}%` : "Sin registrar";
    }

    function actualizarInterfaz() {
        const fisica = calcularFisica();
        aceleracionActual = fisica.aceleracion;

        btnRegistrarMedicion.disabled = !simulacionRealizada;

        estadoTexto.textContent = fisica.estado;
        estadoDetalle.textContent = fisica.detalle;
        indicadorColor.className = fisica.estadoCSS;

        if (modoObjetivo.value === "libre") {
            anguloDisplay.textContent = `${theta.toFixed(1)}°`;
        } else if (thetaCriticoMedido !== null) {
            anguloDisplay.textContent = `${thetaCriticoMedido.toFixed(2)}°`;
        } else {
            anguloDisplay.textContent = "θ oculto";
        }

        plano.style.transform = `rotate(${-theta}deg)`;
        aguja.style.transform = `rotate(${theta - 45}deg)`;

        objetoContenedor.style.transform = `translateX(${-despX}px)`;

        const riesgo = fisica.thetaCritico === 0 ? 100 : clamp((theta / fisica.thetaCritico) * 100, 0, 100);
        nivelRiesgo.style.left = `${riesgo}%`;

        if (medicionRealizada || modoObjetivo.value === "libre") {
            riesgoTexto.textContent = `${riesgo.toFixed(0)}%`;
        } else {
            riesgoTexto.textContent = "Oculto";
        }

        if (modoObjetivo.value === "hallarMu") {
            if (!simulacionRealizada) {
                etiquetaExperimento.textContent = "Presione iniciar simulación. Luego aumente la inclinación gradualmente.";
            } else if (fisica.estado === "ESTABLE") {
                etiquetaExperimento.textContent = "Estado estable: puede registrar un ensayo preliminar y seguir aumentando el ángulo.";
            } else if (fisica.estado === "CRÍTICO") {
                etiquetaExperimento.textContent = "Punto crítico observado. Registre la medición experimental válida.";
            } else {
                etiquetaExperimento.textContent = "El objeto desliza. Registre la medición para calcular μs experimental.";
            }
        } else {
            etiquetaExperimento.textContent = "Modo libre: modifique los parámetros y observe el comportamiento físico.";
        }

        actualizarVectores(fisica);

        if (!datosLiberados() && modoObjetivo.value === "hallarMu") {
            ponerPanelEnEspera();
            limpiarGraficoVisual();
        } else {
            pesoTxt.textContent = `${fisica.W.toFixed(1)} N`;
            normalTxt.textContent = `${fisica.N.toFixed(1)} N`;
            paralelaTxt.textContent = `${fisica.Fp.toFixed(1)} N`;
            friccionTxt.textContent = `${fisica.FfMax.toFixed(1)} N`;
            aceleracionTxt.textContent = `${fisica.aceleracion.toFixed(2)} m/s²`;
            velocidadTxt.textContent = `${velocidad.toFixed(2)} m/s`;
            cronometroTxt.textContent = `${tiempoFisico.toFixed(2)} s`;

            if (thetaCriticoMedido !== null && muSExperimental !== null) {
                anguloCriticoTxt.textContent = `${thetaCriticoMedido.toFixed(2)}°`;
                muExperimentalTxt.textContent = `${muSExperimental.toFixed(3)}`;
                actualizarGrafico(fisica.W, muS, thetaCriticoMedido, fisica.thetaCritico);

                if (ayudaGrafico) {
                    ayudaGrafico.textContent = "Gráfica liberada después de registrar una medición válida.";
                }
            } else if (medicionRealizada) {
                anguloCriticoTxt.textContent = "Aún no válido";
                muExperimentalTxt.textContent = "Ensayo preliminar";
                actualizarGrafico(fisica.W, muS, theta, fisica.thetaCritico);

                if (ayudaGrafico) {
                    ayudaGrafico.textContent = "Medición preliminar registrada. El ángulo crítico aún no fue alcanzado.";
                }
            } else if (modoObjetivo.value === "libre") {
                anguloCriticoTxt.textContent = `${fisica.thetaCritico.toFixed(2)}°`;
                muExperimentalTxt.textContent = "Modo libre";
                actualizarGrafico(fisica.W, muS, theta, fisica.thetaCritico);

                if (ayudaGrafico) {
                    ayudaGrafico.textContent = "Modo libre: la gráfica muestra los valores teóricos.";
                }
            } else {
                anguloCriticoTxt.textContent = "No revelado";
                muExperimentalTxt.textContent = "Sin registrar";
                limpiarGraficoVisual();

                if (ayudaGrafico) {
                    ayudaGrafico.textContent = "La gráfica se mostrará después de registrar una medición.";
                }
            }

            actualizarEcuaciones(fisica);
        }

        actualizarResumenExperimental();

        return fisica;
    }

    function largoDisponiblePlano() {
        const anchoPlano = plano ? plano.offsetWidth : 420;
        const anchoObjeto = objetoContenedor ? objetoContenedor.offsetWidth : 90;
        return Math.max(60, anchoPlano - anchoObjeto - 12);
    }

    function pasoAnimacion(timestamp) {
        if (!simulando) return;

        if (ultimaMarcaTiempo === null) {
            ultimaMarcaTiempo = timestamp;
        }

        const dt = Math.min(0.045, (timestamp - ultimaMarcaTiempo) / 1000);
        ultimaMarcaTiempo = timestamp;

        const fisica = calcularFisica();

        if (fisica.estado === "DESLIZANDO") {
            velocidad += fisica.aceleracion * dt;
            distancia += velocidad * dt;
            tiempoFisico += dt;
            despX += velocidad * 55 * dt;

            const limite = largoDisponiblePlano();

            if (despX >= limite) {
                despX = limite;
                velocidad = 0;
                simulando = false;
                detenerSonidoRoce();
                sonidoCorto("alerta");
            } else {
                iniciarSonidoRoce();
            }
        } else {
            detenerSonidoRoce();
        }

        actualizarInterfaz();

        if (simulando) {
            animacion = requestAnimationFrame(pasoAnimacion);
        }
    }

    function iniciarSimulacion() {
        simulacionRealizada = true;
        simulando = true;
        ultimaMarcaTiempo = null;
        sonidoCorto("click");

        if (animacion) {
            cancelAnimationFrame(animacion);
        }

        animacion = requestAnimationFrame(pasoAnimacion);
        actualizarInterfaz();
    }

    function pausarSimulacion() {
        simulando = false;
        ultimaMarcaTiempo = null;
        detenerSonidoRoce();

        if (animacion) {
            cancelAnimationFrame(animacion);
            animacion = null;
        }

        sonidoCorto("click");
        actualizarInterfaz();
    }

    function reiniciarSoloDeslizamiento() {
        simulando = false;
        ultimaMarcaTiempo = null;

        if (animacion) {
            cancelAnimationFrame(animacion);
            animacion = null;
        }

        detenerSonidoRoce();

        velocidad = 0;
        tiempoFisico = 0;
        distancia = 0;
        despX = 0;

        if (objetoContenedor) {
            objetoContenedor.style.transform = "translateX(0px)";
        }

        sonidoCorto("reinicio");
        actualizarInterfaz();
    }

    function reiniciarTodo() {
        pausarSimulacion();

        masa.value = masasPorDefecto[objeto.value] || 50;
        masaRange.value = masa.value;

        angulo.value = 0;
        anguloRange.value = 0;

        mediciones = [];
        thetaCriticoMedido = null;
        muSExperimental = null;
        errorExperimental = null;
        simulacionRealizada = false;
        medicionRealizada = false;

        velocidad = 0;
        tiempoFisico = 0;
        distancia = 0;
        despX = 0;

        limpiarTabla();
        sonidoCorto("reinicio");
        actualizarInterfaz();
    }

    function registrarMedicion() {
        if (!simulacionRealizada) {
            sonidoCorto("alerta");
            alert("Primero debe iniciar la simulación antes de registrar una medición.");
            return;
        }

        const fisica = calcularFisica();

        const muPorAngulo = tanGrados(theta);
        const error = calcularErrorPorcentual(muPorAngulo, muS);

        const registro = {
            theta,
            masa: m,
            gravedad: g,
            muTeorico: muS,
            fp: fisica.Fp,
            ffMax: fisica.FfMax,
            muTan: muPorAngulo,
            estado: fisica.estado,
            error
        };

        mediciones.push(registro);

        if (mediciones.length > 50) {
            mediciones.shift();
        }

        medicionRealizada = true;

        if (fisica.estado === "CRÍTICO" || fisica.estado === "DESLIZANDO") {
            thetaCriticoMedido = theta;
            muSExperimental = muPorAngulo;
            errorExperimental = error;
            sonidoCorto("ok");
        } else {
            sonidoCorto("click");
        }

        renderizarTabla();
        actualizarInterfaz();
    }

    function renderizarTabla() {
        if (mediciones.length === 0) {
            tablaComparativa.innerHTML = `
                <tr>
                    <td colspan="6" class="tabla-vacia">
                        Inicie la simulación y registre una medición.
                    </td>
                </tr>
            `;
            return;
        }

        tablaComparativa.innerHTML = mediciones.map((item) => `
            <tr>
                <td>${item.theta.toFixed(2)}°</td>
                <td>${item.fp.toFixed(2)}</td>
                <td>${item.ffMax.toFixed(2)}</td>
                <td>${item.muTan.toFixed(3)}</td>
                <td>${item.estado}</td>
                <td>${item.error.toFixed(2)}%</td>
            </tr>
        `).join("");
    }

    function limpiarTabla() {
        mediciones = [];
        renderizarTabla();

        thetaCriticoMedido = null;
        muSExperimental = null;
        errorExperimental = null;
        medicionRealizada = false;

        actualizarResumenExperimental();
    }

function descargarCSV() {
    if (mediciones.length === 0) {
        alert("Primero registre al menos una medición.");
        sonidoCorto("alerta");
        return;
    }

    if (typeof XLSX === "undefined") {
        alert("No se pudo cargar la librería de Excel. Revise el enlace CDN de xlsx-js-style en el HTML.");
        sonidoCorto("alerta");
        return;
    }

    const wb = XLSX.utils.book_new();
    const dataStartRow = 5;

    const aoa = [
        ["REPORTE EXPERIMENTAL - LABORATORIO VIRTUAL DE FRICCIÓN"],
        ["Las columnas Fp, Ff máx., μ experimental y Error % contienen fórmulas reales conectadas con las celdas."],
        [],
        [
            "θ medido (°)",
            "Masa m (kg)",
            "Gravedad g (m/s²)",
            "μs teórico",
            "Fp = m*g*sen(θ)",
            "Ff máx. = μs*m*g*cos(θ)",
            "μ experimental = tan(θ)",
            "Estado",
            "Error %"
        ]
    ];

    mediciones.forEach((item, index) => {
        const filaExcel = dataStartRow + index;

        aoa.push([
            Number(item.theta.toFixed(2)),
            Number(item.masa.toFixed(2)),
            Number(item.gravedad.toFixed(2)),
            Number(item.muTeorico.toFixed(3)),
            {
                t: "n",
                f: `B${filaExcel}*C${filaExcel}*SENO(RADIANES(A${filaExcel}))`,
                v: Number(item.fp.toFixed(2))
            },
            {
                t: "n",
                f: `D${filaExcel}*B${filaExcel}*C${filaExcel}*COS(RADIANES(A${filaExcel}))`,
                v: Number(item.ffMax.toFixed(2))
            },
            {
                t: "n",
                f: `TAN(RADIANES(A${filaExcel}))`,
                v: Number(item.muTan.toFixed(3))
            },
            item.estado,
            {
                t: "n",
                f: `ABS((G${filaExcel}-D${filaExcel})/D${filaExcel})*100`,
                v: Number(item.error.toFixed(2))
            }
        ]);
    });

    const firstDataRow = dataStartRow;
    const lastDataRow = dataStartRow + mediciones.length - 1;

    const formulaTitleRow0 = 5 + mediciones.length;
    const formulaHeaderRow0 = 6 + mediciones.length;

    aoa.push([]);
    aoa.push(["FÓRMULAS UTILIZADAS"]);
    aoa.push(["Magnitud", "Fórmula física", "Fórmula en Excel"]);

    aoa.push([
        "Fuerza paralela",
        "Fp = m · g · sen(θ)",
        `=B${firstDataRow}*C${firstDataRow}*SENO(RADIANES(A${firstDataRow}))`
    ]);

    aoa.push([
        "Fricción máxima",
        "Ff máx. = μs · m · g · cos(θ)",
        `=D${firstDataRow}*B${firstDataRow}*C${firstDataRow}*COS(RADIANES(A${firstDataRow}))`
    ]);

    aoa.push([
        "Coeficiente experimental",
        "μ experimental = tan(θ)",
        `=TAN(RADIANES(A${firstDataRow}))`
    ]);

    aoa.push([
        "Error porcentual",
        "|μ experimental - μ teórico| / μ teórico · 100",
        `=ABS((G${firstDataRow}-D${firstDataRow})/D${firstDataRow})*100`
    ]);

    const ws = XLSX.utils.aoa_to_sheet(aoa);

    ws["!merges"] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 8 } },
        { s: { r: 1, c: 0 }, e: { r: 1, c: 8 } },
        { s: { r: formulaTitleRow0, c: 0 }, e: { r: formulaTitleRow0, c: 2 } }
    ];

    ws["!cols"] = [
        { wch: 14 },
        { wch: 14 },
        { wch: 18 },
        { wch: 12 },
        { wch: 22 },
        { wch: 28 },
        { wch: 24 },
        { wch: 16 },
        { wch: 12 }
    ];

    const estiloTitulo = {
        font: { bold: true, color: { rgb: "FFFFFF" }, sz: 16 },
        fill: { fgColor: { rgb: "0B1F3A" } },
        alignment: { horizontal: "center", vertical: "center" }
    };

    const estiloNota = {
        font: { bold: true, color: { rgb: "1B5E20" } },
        fill: { fgColor: { rgb: "E8F5E9" } },
        alignment: { horizontal: "center", vertical: "center", wrapText: true }
    };

    const estiloHeader = {
        font: { bold: true, color: { rgb: "FFFFFF" } },
        fill: { fgColor: { rgb: "1565C0" } },
        alignment: { horizontal: "center", vertical: "center", wrapText: true },
        border: {
            top: { style: "thin", color: { rgb: "0B3D78" } },
            bottom: { style: "thin", color: { rgb: "0B3D78" } },
            left: { style: "thin", color: { rgb: "0B3D78" } },
            right: { style: "thin", color: { rgb: "0B3D78" } }
        }
    };

    const estiloCelda = {
        alignment: { horizontal: "center", vertical: "center" },
        border: {
            top: { style: "thin", color: { rgb: "8FB3D9" } },
            bottom: { style: "thin", color: { rgb: "8FB3D9" } },
            left: { style: "thin", color: { rgb: "8FB3D9" } },
            right: { style: "thin", color: { rgb: "8FB3D9" } }
        }
    };

    const estiloFormula = {
        font: { bold: true, color: { rgb: "6A4B00" } },
        fill: { fgColor: { rgb: "FFF7D6" } },
        alignment: { horizontal: "center", vertical: "center", wrapText: true },
        border: {
            top: { style: "thin", color: { rgb: "8FB3D9" } },
            bottom: { style: "thin", color: { rgb: "8FB3D9" } },
            left: { style: "thin", color: { rgb: "8FB3D9" } },
            right: { style: "thin", color: { rgb: "8FB3D9" } }
        }
    };

    if (ws["A1"]) ws["A1"].s = estiloTitulo;
    if (ws["A2"]) ws["A2"].s = estiloNota;

    for (let C = 0; C <= 8; C++) {
        const ref = XLSX.utils.encode_cell({ r: 3, c: C });
        if (ws[ref]) ws[ref].s = estiloHeader;
    }

    for (let R = 4; R <= 4 + mediciones.length - 1; R++) {
        for (let C = 0; C <= 8; C++) {
            const ref = XLSX.utils.encode_cell({ r: R, c: C });

            if (ws[ref]) {
                ws[ref].s = estiloCelda;

                if ([4, 5, 6, 8].includes(C)) {
                    ws[ref].s = estiloFormula;
                    ws[ref].z = C === 6 ? "0.000" : "0.00";
                }
            }
        }
    }

    const formulaTitleRef = XLSX.utils.encode_cell({ r: formulaTitleRow0, c: 0 });
    if (ws[formulaTitleRef]) ws[formulaTitleRef].s = estiloTitulo;

    for (let C = 0; C <= 2; C++) {
        const ref = XLSX.utils.encode_cell({ r: formulaHeaderRow0, c: C });
        if (ws[ref]) ws[ref].s = estiloHeader;
    }

    const rango = XLSX.utils.decode_range(ws["!ref"]);

    for (let R = formulaHeaderRow0 + 1; R <= rango.e.r; R++) {
        for (let C = 0; C <= 2; C++) {
            const ref = XLSX.utils.encode_cell({ r: R, c: C });

            if (ws[ref]) {
                ws[ref].s = C === 2 ? estiloFormula : estiloCelda;

                if (C === 2) {
                    ws[ref].t = "s";
                }
            }
        }
    }

    wb.Workbook = {
        CalcPr: {
            calcMode: "auto"
        }
    };

    XLSX.utils.book_append_sheet(wb, ws, "Resultados");
    XLSX.writeFile(wb, "laboratorio_friccion_resultados.xlsx");

    sonidoCorto("ok");
}

    function descargarGrafico() {
        if (!medicionRealizada && modoObjetivo.value === "hallarMu") {
            alert("Primero registre una medición para liberar la gráfica.");
            sonidoCorto("alerta");
            return;
        }

        const enlace = document.createElement("a");
        enlace.download = "grafico_friccion.png";
        enlace.href = graficoFriccion.toBase64Image("image/png", 1);
        enlace.click();
        sonidoCorto("ok");
    }

    function aplicarClima(tipo) {
        tipoClimaActual = tipo;

        btnSol.classList.toggle("active", tipo === "sol");
        btnLluvia.classList.toggle("active", tipo === "lluvia");
        btnNieve.classList.toggle("active", tipo === "nieve");

        if (tipo === "sol") factorClima = 1.0;
        if (tipo === "lluvia") factorClima = 0.78;
        if (tipo === "nieve") factorClima = 0.55;

        actualizarFondoClima();
        actualizarMuDesdeSuperficie();
        actualizarChipSuperficie();
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    }

    function abrirModal(modal) {
        if (!modal) return;
        modal.classList.add("modal-visible");
    }

    function cerrarModal(modal) {
        if (!modal) return;
        modal.classList.remove("modal-visible");
    }

    function iniciarSesion() {
        const nombre = txtCorreo.value.trim();
        const contacto = txtContacto ? txtContacto.value.trim() : "";
        const carrera = txtPassword.value;

        if (!nombre) {
            if (errorNombre) {
                errorNombre.classList.add("visible");
            }

            txtCorreo.classList.add("input-error");
            txtCorreo.focus();
            sonidoCorto("alerta");
            return;
        }

        if (errorNombre) {
            errorNombre.classList.remove("visible");
        }

        txtCorreo.classList.remove("input-error");

        localStorage.setItem("labFriccionNombre", nombre);
        localStorage.setItem("labFriccionContacto", contacto);
        localStorage.setItem("labFriccionCarrera", carrera);

        saludoUsuario.innerHTML = `Hola, ${nombre}. De ${carrera}. Bienvenido(a) al laboratorio.`;

        document.body.classList.remove("app-bloqueada");
        cerrarModal(modalLogin);

        sonidoCorto("ok");
        actualizarInterfaz();
    }

    function recuperarSesion() {
        const nombre = localStorage.getItem("labFriccionNombre");
        const carrera = localStorage.getItem("labFriccionCarrera");

        if (nombre && carrera) {
            txtCorreo.value = nombre;
            txtPassword.value = carrera;
            saludoUsuario.innerHTML = `Hola, ${nombre}. De ${carrera}. Bienvenido al laboratorio.`;
        }
    }

    function aplicarConfig() {
        if (chkAltoContraste.checked) {
            document.body.classList.add("alto-contraste");
        } else {
            document.body.classList.remove("alto-contraste");
        }

        document.body.classList.remove("texto-grande", "texto-extra");

        if (tamTexto.value === "grande") {
            document.body.classList.add("texto-grande");
        }

        if (tamTexto.value === "extra") {
            document.body.classList.add("texto-extra");
        }

        sonidoCorto("ok");
        cerrarModal(modalConfig);

        setTimeout(() => {
            if (graficoFriccion) {
                graficoFriccion.resize();
                graficoFriccion.update();
            }
        }, 150);
    }

    function nuevoReto() {
        const tipos = [
            "theta_desde_fp",
            "mu_desde_friccion_normal",
            "theta_desde_normal",
            "m_desde_fp",
            "muk_desde_aceleracion",
            "normal_desde_friccion",
            "error_desde_mus",
            "gravedad_desde_peso"
        ];

        tipoRetoActual = tipos[Math.floor(Math.random() * tipos.length)];

        const masaReto = [38, 45, 52, 67, 74, 86, 95][Math.floor(Math.random() * 7)];
        const gReto = [9.81, 3.71, 1.62][Math.floor(Math.random() * 3)];
        const thetaReto = [14, 18, 22, 27, 31, 36, 42][Math.floor(Math.random() * 7)];
        const muSReto = [0.28, 0.36, 0.44, 0.52, 0.61, 0.73][Math.floor(Math.random() * 6)];
        const muKReto = [0.16, 0.22, 0.31, 0.38, 0.46][Math.floor(Math.random() * 5)];

        const W = masaReto * gReto;
        const N = W * Math.cos(rad(thetaReto));
        const Fp = W * Math.sin(rad(thetaReto));
        const FfMax = muSReto * N;
        const aceleracion = Math.max(0, gReto * (Math.sin(rad(thetaReto)) - muKReto * Math.cos(rad(thetaReto))));

        if (tipoRetoActual === "theta_desde_fp") {
            respuestaCorrectaReto = deg(Math.asin(Fp / (masaReto * gReto)));
            textoReto.textContent =
                `En un plano inclinado se midió Fp = ${Fp.toFixed(2)} N. Se sabe que m = ${masaReto} kg y g = ${gReto.toFixed(2)} m/s². Sin dar el ángulo, determine θ usando Fp = m·g·sen(θ).`;
            unidadReto.textContent = "°";
        }

        if (tipoRetoActual === "mu_desde_friccion_normal") {
            respuestaCorrectaReto = FfMax / N;
            textoReto.textContent =
                `En el límite de deslizamiento se midió Ff máx. = ${FfMax.toFixed(2)} N y N = ${N.toFixed(2)} N. Determine μs.`;
            unidadReto.textContent = "μ";
        }

        if (tipoRetoActual === "theta_desde_normal") {
            respuestaCorrectaReto = deg(Math.acos(N / (masaReto * gReto)));
            textoReto.textContent =
                `Durante un ensayo se obtuvo N = ${N.toFixed(2)} N. La masa es ${masaReto} kg y g = ${gReto.toFixed(2)} m/s². Determine θ usando N = m·g·cos(θ).`;
            unidadReto.textContent = "°";
        }

        if (tipoRetoActual === "m_desde_fp") {
            respuestaCorrectaReto = Fp / (gReto * Math.sin(rad(thetaReto)));
            textoReto.textContent =
                `Un objeto en un plano de θ = ${thetaReto}° presenta Fp = ${Fp.toFixed(2)} N. Con g = ${gReto.toFixed(2)} m/s², determine la masa m.`;
            unidadReto.textContent = "kg";
        }

        if (tipoRetoActual === "muk_desde_aceleracion") {
            respuestaCorrectaReto =
                (Math.sin(rad(thetaReto)) - aceleracion / gReto) / Math.cos(rad(thetaReto));

            textoReto.textContent =
                `Un objeto ya desliza con a = ${aceleracion.toFixed(2)} m/s² en un plano de θ = ${thetaReto}°. Si g = ${gReto.toFixed(2)} m/s², determine μk usando a = g[sen(θ)-μk·cos(θ)].`;
            unidadReto.textContent = "μk";
        }

        if (tipoRetoActual === "normal_desde_friccion") {
            respuestaCorrectaReto = FfMax / muSReto;
            textoReto.textContent =
                `En una superficie se conoce μs = ${muSReto.toFixed(2)} y se midió Ff máx. = ${FfMax.toFixed(2)} N. Determine la fuerza normal N.`;
            unidadReto.textContent = "N";
        }

        if (tipoRetoActual === "error_desde_mus") {
            const muExperimentalReto = muSReto + 0.04;
            respuestaCorrectaReto = calcularErrorPorcentual(muExperimentalReto, muSReto);

            textoReto.textContent =
                `En laboratorio se obtuvo μ experimental = ${muExperimentalReto.toFixed(2)}. El valor teórico de la superficie es μs = ${muSReto.toFixed(2)}. Determine el error porcentual.`;
            unidadReto.textContent = "%";
        }

        if (tipoRetoActual === "gravedad_desde_peso") {
            respuestaCorrectaReto = W / masaReto;
            textoReto.textContent =
                `Un cuerpo de masa ${masaReto} kg tiene peso W = ${W.toFixed(2)} N en cierto astro. Determine la gravedad local g.`;
            unidadReto.textContent = "m/s²";
        }

        respuestaUsuario.value = "";
        feedbackReto.className = "feedback-oculto";
        feedbackReto.textContent = "";
    }

    function verificarReto() {
        const respuesta = numeroSeguro(respuestaUsuario.value, NaN);

        if (!Number.isFinite(respuesta)) {
            feedbackReto.className = "feedback-error";
            feedbackReto.textContent = "Ingrese una respuesta numérica.";
            sonidoCorto("alerta");
            return;
        }

        let tolerancia = Math.max(Math.abs(respuestaCorrectaReto) * 0.03, 0.05);

        if (tipoRetoActual.includes("theta")) {
            tolerancia = 0.8;
        }

        if (tipoRetoActual.includes("mu")) {
            tolerancia = 0.035;
        }

        if (tipoRetoActual.includes("error")) {
            tolerancia = 1.0;
        }

        if (tipoRetoActual.includes("gravedad")) {
            tolerancia = 0.15;
        }

        const acierto = Math.abs(respuesta - respuestaCorrectaReto) <= tolerancia;

        if (acierto) {
            puntos += 20;
            feedbackReto.className = "feedback-ok";
            feedbackReto.textContent =
                `Correcto. Resultado aproximado: ${respuestaCorrectaReto.toFixed(2)} ${unidadReto.textContent}. +20 puntos.`;
            sonidoCorto("ok");
        } else {
            feedbackReto.className = "feedback-error";
            feedbackReto.textContent =
                `Incorrecto. Resultado esperado: ${respuestaCorrectaReto.toFixed(2)} ${unidadReto.textContent}. Revise la ecuación y despeje la variable.`;
            sonidoCorto("alerta");
        }

        puntosActuales.textContent = puntos;

        const item = document.createElement("p");
        item.textContent =
            `${acierto ? "Correcto" : "Incorrecto"} | ${textoReto.textContent} Resultado: ${respuestaCorrectaReto.toFixed(2)} ${unidadReto.textContent}`;

        historialRetos.querySelector(".historial-vacio")?.remove();
        historialRetos.prepend(item);

        setTimeout(nuevoReto, 1700);
    }

    function sincronizarInputs(inputA, inputB, callback) {
        inputA.addEventListener("input", () => {
            inputB.value = inputA.value;
            callback();
        });

        inputB.addEventListener("input", () => {
            inputA.value = inputB.value;
            callback();
        });
    }

    sincronizarInputs(masa, masaRange, () => {
    if (objeto.value !== "incognita") {
        actualizarControlMasa();
        actualizarInterfaz();
        return;
    }

    reiniciarSoloDeslizamiento();
    actualizarInterfaz();
    });

    sincronizarInputs(angulo, anguloRange, () => {
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    });

    sincronizarInputs(mu, muRange, () => {
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    });

    sincronizarInputs(muK, muKRange, () => {
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    });

    planeta.addEventListener("change", () => {
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    });

    superficie.addEventListener("change", () => {
        actualizarMuDesdeSuperficie();
        actualizarTexturaPlano();
        actualizarChipSuperficie();
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    });

    objeto.addEventListener("change", () => {
    const tipo = objeto.value;
    const nuevaMasa = masasPorDefecto[tipo] || 50;

    masa.value = nuevaMasa;
    masaRange.value = nuevaMasa;

    actualizarControlMasa();
    actualizarObjetoVisual();
    reiniciarSoloDeslizamiento();
    actualizarInterfaz();
    });

    modoObjetivo.addEventListener("change", () => {
        ocultarOMostrarTarjetasMu();
        reiniciarSoloDeslizamiento();
        actualizarInterfaz();
    });

    iniciar.addEventListener("click", iniciarSimulacion);
    pausar.addEventListener("click", pausarSimulacion);
    btnRegistrarMedicion.addEventListener("click", registrarMedicion);
    reiniciarDeslizamiento.addEventListener("click", reiniciarSoloDeslizamiento);
    reiniciar.addEventListener("click", reiniciarTodo);

    btnSol.addEventListener("click", () => aplicarClima("sol"));
    btnLluvia.addEventListener("click", () => aplicarClima("lluvia"));
    btnNieve.addEventListener("click", () => aplicarClima("nieve"));

    btnDescargarCSV.addEventListener("click", descargarCSV);
    btnDescargarPNG.addEventListener("click", descargarGrafico);
    btnLimpiarTabla.addEventListener("click", () => {
        limpiarTabla();
        sonidoCorto("reinicio");
        actualizarInterfaz();
    });

    btnUsuario.addEventListener("click", () => {
        abrirModal(modalLogin);
        document.body.classList.add("app-bloqueada");
    });

    btnInfo.addEventListener("click", () => {
        abrirModal(modalInfo);
        sonidoCorto("click");
    });

    btnCopa.addEventListener("click", () => {
        abrirModal(modalCopa);
        nuevoReto();
        sonidoCorto("click");
    });

    btnConfig.addEventListener("click", () => {
        abrirModal(modalConfig);
        sonidoCorto("click");
    });

    cerrarInfo.addEventListener("click", () => cerrarModal(modalInfo));
    cerrarCopa.addEventListener("click", () => cerrarModal(modalCopa));
    cerrarConfig.addEventListener("click", () => cerrarModal(modalConfig));

    btnIniciarSesion.addEventListener("click", iniciarSesion);
    btnAplicarConfig.addEventListener("click", aplicarConfig);
    btnVerificarReto.addEventListener("click", verificarReto);

    txtCorreo.addEventListener("input", () => {
        if (txtCorreo.value.trim()) {
            txtCorreo.classList.remove("input-error");
            errorNombre.classList.remove("visible");
        }
    });

    txtCorreo.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            iniciarSesion();
        }
    });

    respuestaUsuario.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            verificarReto();
        }
    });

    window.addEventListener("resize", () => {
        reiniciarSoloDeslizamiento();

        setTimeout(() => {
            if (graficoFriccion) {
                graficoFriccion.resize();
                graficoFriccion.update();
            }
        }, 120);
    });

    document.querySelectorAll(".modal-desafio").forEach((modal) => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal && modal !== modalLogin) {
                cerrarModal(modal);
            }
        });
    });

    recuperarSesion();
    actualizarObjetoVisual();
    actualizarTexturaPlano();
    actualizarChipSuperficie();
    actualizarFondoClima();
    actualizarMuDesdeSuperficie();
    ocultarOMostrarTarjetasMu();
    actualizarControlMasa();
    renderizarTabla();
    actualizarInterfaz();
});