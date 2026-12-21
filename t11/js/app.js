// Tarea 11 · Tablón de avisos con jQuery

let avisos = [...AVISOS];   // una copia: los datos de partida no se tocan


// ============================================================
// Bloque 0 · Pintar los avisos
// ============================================================

// Crea el <article> de un aviso y lo devuelve como objeto jQuery (no lo mete en la página)
function crearAviso(aviso) {
  const etiqueta = $("<span>").addClass("badge me-1 " + COLORES[aviso.categoria]).text(aviso.categoria);
  const titulo = $("<strong>").text(aviso.titulo);
  const texto = $("<p>").addClass("mb-0 text-body-secondary").text(aviso.texto);
  const borrar = $("<button>", { type: "button", class: "btn-close", "aria-label": "Borrar el aviso" });
  const contenido = $("<div>").addClass("flex-grow-1").append(etiqueta, titulo, texto);
  const cuerpo = $("<div>").addClass("card-body py-2 d-flex gap-2").append(contenido, borrar);
  return $("<article>").addClass("aviso card mb-2").attr("data-id", aviso.id).append(cuerpo);
}

// Vacía la lista y la vuelve a pintar con todos los avisos
function pintarAvisos() {
  $("#lista").empty().append(avisos.map(crearAviso));
  actualizarContador();
}


// ============================================================
// Bloque 1 · Seleccionar y cambiar  (ejercicio 1)
// ============================================================

// El número de avisos en la etiqueta y el mensaje «No hay avisos» si no queda ninguno
function actualizarContador() {
  const total = $(".aviso").length;
  $("#total").text(total);
  $("#sinAvisos").toggleClass("d-none", total > 0);
}

// Todos los avisos, más claros
function marcarTodosLeidos() {
  const leidos = $(".aviso").addClass("opacity-50");
  console.log("Marcados como leídos:", leidos.length);
}


// ============================================================
// Cuando el documento está preparado
// ============================================================
$(function () {
  pintarAvisos();
  $("#marcarLeidos").on("click", marcarTodosLeidos);   // así se engancha un evento con jQuery


  // ----------------------------------------------------------
  // Bloque 2 · Eventos  (ejercicio 2)
  // ----------------------------------------------------------
  $(".tamano").on("click", function () {
    const boton = $(this);
    $("#lista").removeClass("small fs-5").addClass(boton.data("clase"));
    boton.addClass("active").siblings().removeClass("active");
    console.log("Tamaño:", boton.text());
  });

  $("#buscar").on("input", function () {
    const texto = $(this).val().trim().toLowerCase();
    $(".aviso").each(function () {
      const aviso = $(this);
      aviso.toggle(aviso.text().toLowerCase().includes(texto));
    });
  });
  //     según si su .text() incluye el texto buscado


  // ----------------------------------------------------------
  // Bloque 3 · Formulario  (ejercicio 3)
  // ----------------------------------------------------------
  $("#abrirNuevo").on("click", function () {
    $("#panelNuevo").stop(true, true).slideToggle();
  });

  $("#tituloAviso").on("input", function () {
    $(this).removeClass("is-invalid");
  });

  $("#formAviso").on("submit", function (e) {
    e.preventDefault();
    const campo = $("#tituloAviso");
    const titulo = campo.val().trim();
    campo.toggleClass("is-invalid", titulo === "");
    if (titulo === "") {
      return;
    }

    const aviso = {
      id: Date.now(),
      titulo: titulo,
      categoria: $("#categoriaAviso").val(),
      texto: $("#textoAviso").val().trim(),
    };
    avisos.unshift(aviso);
    $("#lista").prepend(crearAviso(aviso));
    actualizarContador();
    this.reset();
    $("#panelNuevo").stop(true, true).slideUp();
    console.log("Aviso publicado:", aviso);
  });


  // ----------------------------------------------------------
  // Bloque 4 · Preguntas frecuentes  (ejercicio 4)
  // ----------------------------------------------------------
  $(".pregunta").on("click", function () {
    const pregunta = $(this);
    const abierta = pregunta.attr("aria-expanded") === "true";

    // Guardamos el estado antes de cerrar las demás respuestas.
    $(".pregunta").attr("aria-expanded", "false").find(".signo").text("+");
    $(".respuesta").stop(true, true).slideUp();
    if (!abierta) {
      pregunta.attr("aria-expanded", "true").find(".signo").text("−");
      pregunta.next().stop(true, true).slideDown();
    }
  });


  // ----------------------------------------------------------
  // Bloque 5 · Borrar con efecto  (ejercicio 5)
  // ----------------------------------------------------------
  // La delegación también cubre los avisos que se acaban de publicar.
  $("#lista").on("click", ".btn-close", function () {
    const aviso = $(this).closest(".aviso");
    const id = aviso.data("id");
    avisos = avisos.filter((item) => item.id !== id);
    // Bootstrap fija la opacidad con !important. Conservamos su valor inicial para el efecto.
    aviso.css("opacity", aviso.css("opacity")).removeClass("opacity-50");
    aviso.fadeOut(300, function () {
      $(this).remove();
      actualizarContador();
      console.log("Aviso borrado:", id);
    });
  });
});
