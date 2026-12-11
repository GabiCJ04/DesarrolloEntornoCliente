# Tarea 9 · Laboratorio de eventos

**Gabriel Cruz Jiménez · DWEC · 2.º DAW · Curso 2026-27**

Seis ejercicios de eventos, expresiones regulares y cookies en `t9`. Abre `index.html` con **Go Live** y la consola con F12. Las cookies necesitan HTTP.

## Capturas

### a) Página recién cargada

![Página inicial](capturas/a-pagina.png)

Se ven el nombre, las seis tarjetas, cero ideas hechas de dos y ninguna preferencia guardada.

### b) Formas de enganchar eventos y teclado

![Ejercicios 1 y 2](capturas/b-ej1-ej2.png)

Los cuatro botones producen cinco líneas: la segunda asignación de `.onclick` sustituye la primera; los dos `addEventListener` se acumulan. `once` responde una vez aunque se pulse dos. `currentTarget` cambia el botón incluso pulsando su icono.

Con Mayús, `key` es `A` y `code` sigue siendo `KeyA`. `preventDefault()` bloquea letras; borrar y los atajos funcionan. Esc limpia registros y teclado.

### c) Captura, burbujeo y delegación

![Ejercicios 3 y 4](capturas/c-ej3-ej4.png)

La captura baja por exterior, medio e interior. El burbujeo vuelve por interior y medio, donde `stopPropagation()` lo detiene. Sin detenerlo llegaría a exterior; sin activar la captura solo se registraría el burbujeo. `target` permanece en interior; `currentTarget` identifica cada caja que escucha.

La idea nueva está tachada: su clic sube al único manejador de la lista.

### d) Expresiones regulares

![Comprobador de formatos](capturas/d-ej5-regex.png)

DNI, teléfono y correo tienen formato válido. `53000` supera el límite postal y `1234 ABC` contiene una vocal. `^` y `$` exigen comprobar todo el texto. Se ocultan tres teléfonos: sin `g`, `replace()` cambia solamente el primero. Si `match()` devuelve `null`, el contador queda en cero.

### e) Cookies después de recargar

![Preferencias persistentes](capturas/e-ej6-cookies.png)

El tema oscuro y el saludo se recuperan tras recargar. `document.cookie` muestra `nombre` codificado y `tema=oscuro`. `max-age=2592000` establece 30 días; `path=/` abarca el sitio y `SameSite=Lax` limita envíos entre sitios. Se borran con `max-age=0` y el mismo path.

## Reflexión

El burbujeo lleva los clics de los hijos hasta la lista.  
La delegación aprovecha ese recorrido con un único manejador.  
Así también funcionan las ideas creadas después.  
Una expresión comprueba formato, no que un correo exista o un DNI sea auténtico.  
El servidor debe validar: los controles del navegador pueden saltarse.  
Guardaría preferencias como el tema; nunca contraseñas ni datos bancarios en estas cookies.

## Fuentes

- Enunciado y apuntes del tema 9.
- [Plantilla de la asignatura](https://github.com/DRodero/DWEC_2627/tree/main/tema09_plantilla).
- [MDN: addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener).
- [MDN: document.cookie](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie).
- [regex101](https://regex101.com/): pruebas de patrones con casos válidos e inválidos.
