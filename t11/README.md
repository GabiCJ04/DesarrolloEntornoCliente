# Tarea 11 · Escribe menos: de JavaScript a jQuery

**Gabriel Cruz Jiménez · DWEC · 2.º DAW · Curso 2026-27**

Abre `index.html` con **Go Live** y usa el enlace de la cabecera para comparar el tablón con `vanilla.html`. Abre la consola con F12. Al recargar vuelven los cinco avisos iniciales.

## Líneas de código

| Bloque | Función | JavaScript | jQuery |
|---|---|---:|---:|
| 0 | Pintar avisos | 35 | 14 |
| 1 | Contador y leídos | 13 | 12 |
| 2 | Tamaño y búsqueda | 22 | 13 |
| 3 | Formulario | 27 | 27 |
| 4 | Preguntas frecuentes | 16 | 10 |
| 5 | Borrado con efecto | 15 | 12 |
| | **Total** | **128** | **88** |

El recuento sigue los separadores de cada archivo. Incluye la copia inicial del array en el bloque 0 y las llaves de cierre. Excluye líneas vacías y comentarios.

## Capturas

### El tablón al cargar

![Tablón inicial con cinco avisos](capturas/a-pagina.png)

Las dos versiones muestran los mismos cinco avisos y categorías. La cabecera indica qué versión está abierta.

### La consola de Chrome

![Versión y selecciones en DevTools](capturas/b-consola.png)

`jQuery.fn.jquery` devuelve `3.8.0`. La selección `$(".aviso")` reúne cinco artículos en un objeto jQuery con métodos como `.addClass()`. Con `document.querySelectorAll(".aviso")` se obtiene una `NodeList` estática de los mismos elementos.

### Tamaño y búsqueda

![Dos exámenes con A+ seleccionado](capturas/c-eventos.png)

«Examen» deja dos avisos visibles de cinco. Una llamada a `.on()` cubre los tres tamaños. En JavaScript, el bucle ejecuta la misma línea con `addEventListener` tres veces, una por botón.

### Validación del título

![Panel abierto con el error de título obligatorio](capturas/d-formulario.png)

El panel se desliza con `.slideToggle()` y aparece de golpe en la referencia. Un título vacío o con espacios impide publicar. El error desaparece al escribir.

### Preguntas frecuentes

![Respuesta abierta sobre el navegador](capturas/e-faq.png)

Antes de cerrar las respuestas se lee `aria-expanded`. Si valía `"false"`, se abre la respuesta siguiente y el signo cambia a «−». Otro clic la cierra.

## Reflexión

La mayor diferencia está al pintar los avisos, donde se ahorran 21 líneas.<br>
Encadenar `.addClass()`, `.text()` y `.append()` simplifica la creación de cada tarjeta.<br>
En el formulario, ambas versiones necesitan validar, construir el objeto y actualizar la lista.<br>
Por eso el bloque ocupa 27 líneas en los dos archivos.<br>
Al borrar, `.fadeOut()` permite retirar la tarjeta y recalcular el total al acabar la animación.<br>
La referencia crea la animación con `animate()` y asigna esa limpieza a `onfinish`.

## Fuentes

- [Plantilla y versión de referencia de DWEC](https://github.com/DRodero/DWEC_2627/tree/main/tema11_plantilla)
- [Eventos y delegación con .on()](https://api.jquery.com/on/)
- [Efecto y función de cierre de .fadeOut()](https://api.jquery.com/fadeOut/)

## Uso de IA

Se ha usado ChatGPT para realizar el readme.md