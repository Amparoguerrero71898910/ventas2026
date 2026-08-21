/* =====================================================
   FORMULARIO DE CONTACTO
===================================================== */

const formulario = document.getElementById("formularioContacto");

const mensaje = document.getElementById("mensaje");

const sugerencias = document.getElementById("sugerencias");

const contador = document.getElementById("contador");


/* =====================================================
   CONTADOR DE CARACTERES
===================================================== */

sugerencias.addEventListener("input", function () {

    contador.textContent = sugerencias.value.length;

});


/* =====================================================
   ENVÍO DEL FORMULARIO
===================================================== */

formulario.addEventListener("submit", function (event) {

    event.preventDefault();


    /* Obtener datos */

    const nombres =
        document.getElementById("nombres").value.trim();

    const apellidos =
        document.getElementById("apellidos").value.trim();

    const correo =
        document.getElementById("correo").value.trim();

    const servicio =
        document.getElementById("servicio").value;

    const texto =
        document.getElementById("sugerencias").value.trim();

    const acepto =
        document.getElementById("acepto").checked;


    /* =================================================
       VALIDACIONES
    ================================================= */

    if (nombres === "") {

        mostrarError("Ingrese sus nombres.");

        return;
    }


    if (apellidos === "") {

        mostrarError("Ingrese sus apellidos.");

        return;
    }


    if (correo === "") {

        mostrarError("Ingrese su correo electrónico.");

        return;
    }


    if (!validarCorreo(correo)) {

        mostrarError(
            "Ingrese un correo electrónico válido."
        );

        return;
    }


    if (servicio === "") {

        mostrarError(
            "Seleccione uno de los 20 servicios."
        );

        return;
    }


    if (texto === "") {

        mostrarError(
            "Escriba una sugerencia o mensaje."
        );

        return;
    }


    if (!acepto) {

        mostrarError(
            "Debe confirmar que los datos son correctos."
        );

        return;
    }


    /* =================================================
       CREAR MENSAJE PARA EL CORREO
    ================================================= */

    const destinatario =
        "aguerrerofacundo@gmail.com";


    const asunto =
        "Solicitud de servicio - " + servicio;


    const cuerpo =
`NUEVA SOLICITUD DE CONTACTO

Nombres: ${nombres}

Apellidos: ${apellidos}

Correo electrónico: ${correo}

Servicio solicitado:
${servicio}

Sugerencias / mensaje:
${texto}

--------------------------------
Formulario web
Soluciones Técnicas
`;


    /* =================================================
       CREAR ENLACE MAILTO
    ================================================= */

    const mailto =
        "mailto:" +
        destinatario +
        "?subject=" +
        encodeURIComponent(asunto) +
        "&body=" +
        encodeURIComponent(cuerpo);


    /* =================================================
       MENSAJE DE CONFIRMACIÓN
    ================================================= */

    mostrarExito(
        "Formulario preparado correctamente. " +
        "Se abrirá tu programa de correo para completar el envío."
    );


    /* Abrir correo */

    setTimeout(function () {

        window.location.href = mailto;

    }, 1000);

});


/* =====================================================
   VALIDAR CORREO
===================================================== */

function validarCorreo(correo) {

    const expresion =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expresion.test(correo);

}


/* =====================================================
   MOSTRAR ERROR
===================================================== */

function mostrarError(texto) {

    mensaje.textContent = "⚠️ " + texto;

    mensaje.className = "mensaje error";

}


/* =====================================================
   MOSTRAR ÉXITO
===================================================== */

function mostrarExito(texto) {

    mensaje.textContent = "✅ " + texto;

    mensaje.className = "mensaje exito";

}


/* =====================================================
   LIMPIAR FORMULARIO
===================================================== */

formulario.addEventListener("reset", function () {

    setTimeout(function () {

        contador.textContent = "0";

        mensaje.textContent = "";

        mensaje.className = "mensaje";

    }, 50);

});