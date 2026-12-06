
/* ==================================================
   CREDITIA PRO
   MOTOR DE ANALISIS CUALITATIVO
   INFORME EJECUTIVO DE UNA PAGINA
   ================================================== */

// 1. ALMACENAMIENTO

function obtenerClientes() {
    try {
        const datos = JSON.parse(localStorage.getItem("creditia_clientes") || "[]");
        return Array.isArray(datos) ? datos : [];
    } catch (error) {
        return [];
    }
}

function obtenerEvaluaciones() {
    try {
        const datos = JSON.parse(localStorage.getItem("creditia_evaluaciones") || "[]");
        return Array.isArray(datos) ? datos : [];
    } catch (error) {
        return [];
    }
}

function guardarEvaluaciones(datos) {
    localStorage.setItem("creditia_evaluaciones", JSON.stringify(datos));
}

// 2. REGISTRAR CLIENTES

function guardarCliente() {
    const nombre = document.getElementById("nombre").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const tipo = document.getElementById("tipoCredito").value;

    if (!nombre || !cedula || !tipo) {
        alert("Completa todos los campos.");
        return;
    }

    const clientes = obtenerClientes();

    if (clientes.some(c => c.cedula === cedula)) {
        alert("Esta identificación ya está registrada.");
        return;
    }

    clientes.push({ nombre, cedula, tipo });

    try {
        localStorage.setItem("creditia_clientes", JSON.stringify(clientes));
    } catch (error) {
        alert("No fue posible guardar el cliente.");
        return;
    }

    document.getElementById("nombre").value = "";
    document.getElementById("cedula").value = "";
    document.getElementById("tipoCredito").value = "";

    actualizarClientes();
    actualizarHistorial();
    buscarCliente();

    alert("Cliente registrado correctamente.");
}

// 3. ACTUALIZAR SELECTOR DE CLIENTES

function actualizarClientes() {
    const selector = document.getElementById("clienteEvaluar");
    if (!selector) return;

    const anterior = selector.value;
    selector.innerHTML = '<option value="">Seleccionar cliente</option>';

    obtenerClientes().forEach(c => {
        const opcion = document.createElement("option");
        opcion.value = c.cedula;
        opcion.textContent = c.nombre + " - " + c.cedula;
        selector.appendChild(opcion);
    });

    selector.value = anterior;
}

// 4. BUSCAR CLIENTES

function buscarCliente() {
    const busqueda = document.getElementById("busqueda");
    const resultados = document.getElementById("resultados");

    if (!busqueda || !resultados) return;

    const consulta = busqueda.value.toLowerCase().trim();

    const encontrados = obtenerClientes().filter(c =>
        String(c.nombre || "").toLowerCase().includes(consulta) ||
        String(c.cedula || "").includes(consulta)
    );

    resultados.innerHTML = "";

    encontrados.forEach(c => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "cliente";

        const nombre = document.createElement("strong");
        nombre.textContent = c.nombre;

        const detalle = document.createElement("p");
        detalle.textContent =
            "Identificación: " + c.cedula +
            " | Crédito: " + c.tipo;

        tarjeta.append(nombre, detalle);
        resultados.appendChild(tarjeta);
    });
}

// 5. MOTOR DE ANALISIS CUALITATIVO

function analizarEvaluacion(e) {
    const pilares = [
        {
            nombre: "Estabilidad",
            clasificacion: e.clasificacionEstabilidad,
            observacion: e.observacionesEstabilidad
        },
        {
            nombre: "Responsabilidad en pagos",
            clasificacion: e.clasificacionPagos,
            observacion: e.pagos
        },
        {
            nombre: "Reputación",
            clasificacion: e.clasificacionReputacion,
            observacion: e.reputacion
        },
        {
            nombre: "Habilidad empresarial",
            clasificacion: e.clasificacionHabilidad,
            observacion: e.habilidad
        }
    ];

    const fortalezas = [];
    const alertas = [];
    const pendientes = [];
    const recomendaciones = [];

    pilares.forEach(pilar => {
        if (pilar.clasificacion === "Favorable") {
            fortalezas.push(
                pilar.nombre + ": clasificación favorable."
            );
        } else if (pilar.clasificacion === "Desfavorable") {
            alertas.push(
                pilar.nombre +
                ": se identifican aspectos desfavorables que requieren análisis."
            );

            recomendaciones.push(
                "Profundizar en los hallazgos de " +
                pilar.nombre.toLowerCase() +
                " y verificar sus causas."
            );
        } else if (
            pilar.clasificacion === "Requiere verificación"
        ) {
            pendientes.push(
                pilar.nombre + ": requiere comprobación adicional."
            );

            recomendaciones.push(
                "Ampliar la verificación de " +
                pilar.nombre.toLowerCase() +
                " antes de emitir una conclusión."
            );
        } else {
            pendientes.push(
                pilar.nombre + ": no tiene clasificación registrada."
            );
        }
    });

    if (e.residencia === "Más de 2 años") {
        fortalezas.push(
            "Residencia: permanencia superior a dos años, según lo registrado."
        );
    }

    if (e.negocio === "Más de 2 años") {
        fortalezas.push(
            "Antigüedad del negocio: actividad superior a dos años, según lo registrado."
        );
    }

    if (e.vivienda === "Propia") {
        fortalezas.push(
            "Vivienda: se registró vivienda propia; verificar los soportes."
        );
    }

    if (e.procedencia === "Reside en su zona de origen") {
        fortalezas.push(
            "Procedencia: reside en su zona de origen, según lo registrado."
        );
    }

    let concepto;

    if (alertas.length > 0) {
        concepto =
            "La evaluación presenta uno o más pilares con clasificación desfavorable. " +
            "Se requiere profundizar en los hallazgos, contrastar la información y " +
            "documentar las verificaciones antes de emitir un concepto definitivo.";
    } else if (pendientes.length > 0) {
        concepto =
            "La evaluación contiene aspectos pendientes de verificación o clasificación. " +
            "Se recomienda completar las comprobaciones antes de emitir un concepto definitivo.";
    } else {
        concepto =
            "Los cuatro pilares fueron clasificados como favorables. " +
            "Se recomienda validar los soportes y realizar la revisión integral " +
            "antes de emitir el concepto definitivo.";
    }

    if (recomendaciones.length === 0) {
        recomendaciones.push(
            "Validar la información registrada y los soportes de la visita de campo."
        );

        recomendaciones.push(
            "Continuar con la revisión integral conforme a las políticas de la entidad."
        );
    }

    return {
        pilares,
        fortalezas,
        alertas,
        pendientes,
        recomendaciones,
        concepto
    };
}

// 6. GUARDAR EVALUACION

function guardarEvaluacion() {
    const selectorCliente = document.getElementById("clienteEvaluar");
    const cedula = selectorCliente ? selectorCliente.value : "";

    const campos = [
        "residencia",
        "negocio",
        "vivienda",
        "procedencia",
        "clasificacionEstabilidad",
        "observacionesEstabilidad",
        "clasificacionPagos",
        "pagos",
        "clasificacionReputacion",
        "reputacion",
        "clasificacionHabilidad",
        "habilidad",
        "observaciones"
    ];

    if (!cedula) {
        alert("Selecciona un cliente.");
        return;
    }

    const datos = {};

    for (const campo of campos) {
        const elemento = document.getElementById(campo);

        if (!elemento) {
            alert("No se encuentra el campo: " + campo);
            return;
        }

        datos[campo] = elemento.value.trim();

        if (!datos[campo]) {
            alert("Completa el campo: " + campo);
            elemento.focus();
            return;
        }
    }

    const cliente = obtenerClientes().find(c => c.cedula === cedula);

    if (!cliente) {
        alert("No se encontró el cliente seleccionado.");
        return;
    }

    const evaluacion = {
        id: "EV-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 7),
        cedula,
        nombre: cliente.nombre,
        fecha: new Date().toISOString(),
        ...datos
    };

    evaluacion.analisis = analizarEvaluacion(evaluacion);

    const evaluaciones = obtenerEvaluaciones();
    evaluaciones.push(evaluacion);

    try {
        guardarEvaluaciones(evaluaciones);
    } catch (error) {
        alert("No fue posible guardar la evaluación.");
        return;
    }

    mostrarAnalisis(evaluacion);

    campos.forEach(campo => {
        document.getElementById(campo).value = "";
    });

    selectorCliente.value = "";
    actualizarHistorial();

    alert("Evaluación y concepto técnico guardados correctamente.");
}

// 7. MOSTRAR ANALISIS

function agregarListaAnalisis(contenedor, tituloTexto, elementos) {
    const titulo = document.createElement("h4");
    titulo.textContent = tituloTexto;
    contenedor.appendChild(titulo);

    const lista = document.createElement("ul");

    if (!elementos || elementos.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No se identificaron elementos en esta categoría.";
        lista.appendChild(item);
    } else {
        elementos.forEach(texto => {
            const item = document.createElement("li");
            item.textContent = texto;
            lista.appendChild(item);
        });
    }

    contenedor.appendChild(lista);
}

function mostrarAnalisis(e) {
    const resultado = document.getElementById("resultadoEvaluacion");
    if (!resultado) return;

    const analisis = e.analisis || analizarEvaluacion(e);
    resultado.innerHTML = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "Análisis CreditIA Pro";
    resultado.appendChild(titulo);

    const cliente = document.createElement("p");
    cliente.textContent = "Cliente: " + e.nombre;
    resultado.appendChild(cliente);

    analisis.pilares.forEach(pilar => {
        const encabezado = document.createElement("h4");
        encabezado.textContent = pilar.nombre;
        resultado.appendChild(encabezado);

        const clasificacion = document.createElement("p");
        clasificacion.textContent =
            "Clasificación: " + (pilar.clasificacion || "No registrada");
        resultado.appendChild(clasificacion);

        const observacion = document.createElement("p");
        observacion.textContent =
            "Observaciones: " + (pilar.observacion || "Sin observaciones");
        resultado.appendChild(observacion);
    });

    agregarListaAnalisis(resultado, "Fortalezas identificadas", analisis.fortalezas);
    agregarListaAnalisis(resultado, "Alertas identificadas", analisis.alertas);
    agregarListaAnalisis(resultado, "Aspectos pendientes", analisis.pendientes);
    agregarListaAnalisis(resultado, "Recomendaciones al analista", analisis.recomendaciones);

    const tituloConcepto = document.createElement("h4");
    tituloConcepto.textContent = "Concepto técnico preliminar";
    resultado.appendChild(tituloConcepto);

    const concepto = document.createElement("p");
    concepto.textContent = analisis.concepto;
    resultado.appendChild(concepto);

    const nota = document.createElement("p");
    nota.textContent =
        "Este análisis es una herramienta de apoyo cualitativo. " +
        "No aprueba ni rechaza solicitudes automáticamente. " +
        "La decisión final corresponde al analista autorizado.";
    resultado.appendChild(nota);
}

// 8. ACTUALIZAR HISTORIAL

function actualizarHistorial() {
    const selector = document.getElementById("clienteHistorial");
    if (!selector) return;

    const anterior = selector.value;

    selector.innerHTML =
        '<option value="">Seleccionar cliente para consultar historial</option>';

    obtenerClientes().forEach(c => {
        const opcion = document.createElement("option");
        opcion.value = c.cedula;
        opcion.textContent = c.nombre + " - " + c.cedula;
        selector.appendChild(opcion);
    });

    selector.value = anterior;
}

// 9. CONSULTAR HISTORIAL

function consultarHistorial() {
    const selector = document.getElementById("clienteHistorial");
    const resultado = document.getElementById("historialEvaluaciones");

    if (!selector || !resultado) return;

    const cedula = selector.value;

    if (!cedula) {
        alert("Selecciona un cliente.");
        return;
    }

    const anteriores = obtenerEvaluaciones()
        .filter(e => e.cedula === cedula)
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    resultado.innerHTML = "";

    if (!anteriores.length) {
        resultado.textContent =
            "Este cliente todavía no tiene evaluaciones.";
        return;
    }

    anteriores.forEach((e, indice) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "cliente";

        const titulo = document.createElement("h4");
        titulo.textContent = "Evaluación " + (indice + 1);

        const fecha = document.createElement("p");
        fecha.textContent =
            "Fecha: " +
            (e.fecha ? new Date(e.fecha).toLocaleString("es-CO") : "No disponible");

        tarjeta.append(titulo, fecha);

        const analisis = e.analisis || analizarEvaluacion(e);

        const resumen = document.createElement("p");
        resumen.textContent =
            "Fortalezas: " + analisis.fortalezas.length +
            " | Alertas: " + analisis.alertas.length +
            " | Pendientes: " + analisis.pendientes.length;
        tarjeta.appendChild(resumen);

        const concepto = document.createElement("p");
        concepto.textContent = "Concepto: " + analisis.concepto;
        tarjeta.appendChild(concepto);

        const identificador = e.id || e.fecha;

        const completo = document.createElement("button");
        completo.textContent = "Informe completo PDF";
        completo.onclick = () =>
            generarInforme("completo", identificador);

        const ejecutivo = document.createElement("button");
        ejecutivo.textContent = "Informe ejecutivo PDF";
        ejecutivo.onclick = () =>
            generarInforme("ejecutivo", identificador);

        tarjeta.append(completo, ejecutivo);
        resultado.appendChild(tarjeta);
    });
}

// 10. GENERAR INFORMES

function generarInforme(tipo, identificador = null) {
    const evaluaciones = obtenerEvaluaciones();

    if (!evaluaciones.length) {
        alert("Primero debes guardar una evaluación.");
        return;
    }

    const e = identificador
        ? evaluaciones.find(x =>
            x.id === identificador ||
            (!x.id && x.fecha === identificador)
          )
        : evaluaciones[evaluaciones.length - 1];

    if (!e) {
        alert("No se encontró la evaluación seleccionada.");
        return;
    }

    const cliente = obtenerClientes().find(c => c.cedula === e.cedula);
    const analisis = e.analisis || analizarEvaluacion(e);

    function seguro(valor) {
        return String(valor ?? "").replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
    }

    // Limita el texto para mantener compacto el informe ejecutivo.
    function resumirTexto(valor, limite = 150) {
        const texto = String(valor || "No registrado").trim();

        if (texto.length <= limite) return texto;

        return texto.slice(0, limite).trimEnd() + "...";
    }

    const campos = [
        ["Estabilidad", e.clasificacionEstabilidad],
        ["Observaciones de estabilidad", e.observacionesEstabilidad],
        ["Antigüedad de residencia", e.residencia],
        ["Antigüedad del negocio", e.negocio],
        ["Vivienda", e.vivienda],
        ["Procedencia", e.procedencia],
        ["Responsabilidad en pagos", e.clasificacionPagos],
        ["Detalle de pagos", e.pagos],
        ["Reputación", e.clasificacionReputacion],
        ["Detalle de reputación", e.reputacion],
        ["Habilidad empresarial", e.clasificacionHabilidad],
        ["Detalle de habilidad", e.habilidad],
        ["Observaciones de visita", e.observaciones]
    ];

    const contenidoCompleto = campos.map(c =>
        "<p><strong>" + seguro(c[0]) +
        ":</strong> " + seguro(c[1] || "No registrado") + "</p>"
    ).join("");

    function listaHTML(elementos) {
        if (!elementos || elementos.length === 0) {
            return "<li>Ninguno identificado</li>";
        }

        return elementos.map(item =>
            "<li>" + seguro(item) + "</li>"
        ).join("");
    }

    // En el ejecutivo se muestran máximo dos elementos por categoría.
    function listaEjecutiva(elementos) {
        if (!elementos || elementos.length === 0) {
            return "<span>Ninguno identificado</span>";
        }

        const visibles = elementos.slice(0, 2);
        let html = "<ul>";

        visibles.forEach(item => {
            html += "<li>" + seguro(resumirTexto(item, 125)) + "</li>";
        });

        if (elementos.length > 2) {
            html += "<li>Y " + (elementos.length - 2) +
                " elemento(s) adicional(es), consultar informe completo.</li>";
        }

        html += "</ul>";
        return html;
    }

    const fecha = e.fecha
        ? new Date(e.fecha).toLocaleString("es-CO")
        : "No disponible";

    const nombreCliente = cliente?.nombre || e.nombre || "No disponible";
    const tipoCredito = cliente?.tipo || "No registrado";

    const contenidoPilares = `
        <table class="tabla-pilares">
            <thead>
                <tr>
                    <th>Pilar evaluado</th>
                    <th>Clasificación</th>
                </tr>
            </thead>
            <tbody>
                ${analisis.pilares.map(p => `
                    <tr>
                        <td>${seguro(p.nombre)}</td>
                        <td>${seguro(p.clasificacion || "No registrada")}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;

    const contenidoEjecutivo = `
        <h2>Resultado de los cuatro pilares</h2>
        ${contenidoPilares}

        <div class="resumen-columnas">
            <section>
                <h3>Fortalezas</h3>
                ${listaEjecutiva(analisis.fortalezas)}
            </section>

            <section>
                <h3>Alertas</h3>
                ${listaEjecutiva(analisis.alertas)}
            </section>

            <section>
                <h3>Pendientes</h3>
                ${listaEjecutiva(analisis.pendientes)}
            </section>

            <section>
                <h3>Recomendaciones</h3>
                ${listaEjecutiva(analisis.recomendaciones)}
            </section>
        </div>

        <section class="concepto">
            <h2>Concepto técnico preliminar</h2>
            <p>${seguro(resumirTexto(analisis.concepto, 320))}</p>
        </section>
    `;

    const contenidoAnalisisCompleto = `
        <h3>Fortalezas identificadas</h3>
        <ul>${listaHTML(analisis.fortalezas)}</ul>

        <h3>Alertas identificadas</h3>
        <ul>${listaHTML(analisis.alertas)}</ul>

        <h3>Aspectos pendientes</h3>
        <ul>${listaHTML(analisis.pendientes)}</ul>

        <h3>Recomendaciones al analista</h3>
        <ul>${listaHTML(analisis.recomendaciones)}</ul>

        <h3>Concepto técnico preliminar</h3>
        <p>${seguro(analisis.concepto)}</p>
    `;

    const esEjecutivo = tipo === "ejecutivo";

    const contenido = esEjecutivo
        ? contenidoEjecutivo
        : `
            <h2>Resultado de la evaluación</h2>
            ${contenidoCompleto}
            <h2>Análisis CreditIA Pro</h2>
            ${contenidoAnalisisCompleto}
        `;

    const ventana = window.open("", "_blank");

    if (!ventana) {
        alert("Permite las ventanas emergentes para generar el informe.");
        return;
    }

    ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Informe CreditIA Pro</title>

            <style>
                @page {
                    size: A4;
                    margin: 12mm;
                }

                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    margin: 30px;
                    color: #243447;
                    font-size: 12px;
                }

                header {
                    background: #102c46;
                    color: white;
                    padding: 20px;
                    text-align: center;
                }

                header h1 {
                    margin: 0 0 5px;
                    font-size: 25px;
                }

                header p {
                    margin: 4px 0;
                }

                h2, h3 {
                    color: #087f8c;
                }

                p, li {
                    line-height: 1.5;
                }

                .nota {
                    margin-top: 25px;
                    padding: 15px;
                    border: 1px solid #087f8c;
                }

                .datos-cliente {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 5px 15px;
                    padding: 10px;
                    background: #f1f5f8;
                    border-left: 4px solid #087f8c;
                }

                .datos-cliente p {
                    margin: 4px 0;
                }

                .tabla-pilares {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 8px 0 12px;
                }

                .tabla-pilares th {
                    background: #102c46;
                    color: white;
                    text-align: left;
                }

                .tabla-pilares th,
                .tabla-pilares td {
                    border: 1px solid #d5dde5;
                    padding: 7px;
                }

                .resumen-columnas {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 8px;
                }

                .resumen-columnas section {
                    border: 1px solid #d5dde5;
                    padding: 7px 10px;
                    border-radius: 4px;
                    break-inside: avoid;
                }

                .resumen-columnas h3 {
                    margin: 3px 0 5px;
                    font-size: 12px;
                }

                .resumen-columnas ul {
                    margin: 4px 0;
                    padding-left: 17px;
                }

                .resumen-columnas li {
                    margin-bottom: 3px;
                }

                .concepto {
                    background: #f1f5f8;
                    border-left: 4px solid #087f8c;
                    padding: 8px 12px;
                    margin-top: 10px;
                    break-inside: avoid;
                }

                .concepto h2 {
                    margin: 0 0 5px;
                    font-size: 14px;
                }

                .concepto p {
                    margin: 3px 0;
                }

                .pie {
                    margin-top: 12px;
                    font-size: 9px;
                    color: #526273;
                    text-align: center;
                }

                button {
                    margin-top: 20px;
                    padding: 10px 18px;
                    background: #087f8c;
                    color: white;
                    border: none;
                    cursor: pointer;
                    border-radius: 4px;
                }

                /* FORMATO ESPECIAL DEL INFORME EJECUTIVO */

                body.ejecutivo {
                    margin: 0;
                    font-size: 10px;
                }

                body.ejecutivo header {
                    padding: 10px;
                }

                body.ejecutivo header h1 {
                    font-size: 21px;
                }

                body.ejecutivo h2 {
                    font-size: 13px;
                    margin: 10px 0 5px;
                }

                body.ejecutivo h3 {
                    font-size: 11px;
                }

                body.ejecutivo p,
                body.ejecutivo li {
                    line-height: 1.25;
                }

                body.ejecutivo .datos-cliente {
                    padding: 7px;
                    gap: 2px 12px;
                }

                body.ejecutivo .tabla-pilares {
                    margin: 5px 0 8px;
                }

                body.ejecutivo .tabla-pilares th,
                body.ejecutivo .tabla-pilares td {
                    padding: 5px 7px;
                }

                body.ejecutivo .resumen-columnas section {
                    padding: 5px 7px;
                }

                body.ejecutivo .resumen-columnas ul {
                    margin: 3px 0;
                }

                body.ejecutivo .concepto {
                    padding: 7px 9px;
                    margin-top: 7px;
                }

                body.ejecutivo .nota {
                    margin-top: 8px;
                    padding: 7px;
                    font-size: 9px;
                }

                body.ejecutivo .pie {
                    margin-top: 7px;
                }

                @media print {
                    button {
                        display: none !important;
                    }

                    body.ejecutivo {
                        margin: 0;
                        font-size: 9px;
                    }

                    body.ejecutivo header {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }

                    body.ejecutivo .concepto,
                    body.ejecutivo .resumen-columnas section,
                    body.ejecutivo .datos-cliente {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }

                    body.ejecutivo {
                        break-inside: avoid;
                    }
                }
            </style>
        </head>

        <body class="${esEjecutivo ? "ejecutivo" : "completo"}">

            <header>
                <h1>CreditIA Pro</h1>
                <p>Informe ${esEjecutivo ? "ejecutivo" : "completo"}</p>
                <p>Evaluación cualitativa</p>
            </header>

            <h2>Identificación del cliente</h2>

            <div class="datos-cliente">
                <p><strong>Nombre:</strong> ${seguro(nombreCliente)}</p>
                <p><strong>Identificación:</strong> ${seguro(e.cedula)}</p>
                <p><strong>Tipo de crédito:</strong> ${seguro(tipoCredito)}</p>
                <p><strong>Fecha:</strong> ${seguro(fecha)}</p>
            </div>

            ${contenido}

            <div class="nota">
                <strong>Nota:</strong>
                Este informe es una herramienta de apoyo cualitativo.
                No constituye aprobación ni rechazo automático.
                La decisión final corresponde al analista autorizado.
            </div>

            <div class="pie">
                CreditIA Pro - Documento de trabajo
            </div>

            <button onclick="window.print()">
                Imprimir / Guardar como PDF
            </button>

        </body>
        </html>
    `);

    ventana.document.close();
    ventana.focus();
}

// 11. INICIAR APLICACION

actualizarClientes();
buscarCliente();
actualizarHistorial();
