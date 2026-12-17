# Tarea 10 · Cafetería de Gabriel

**Gabriel Cruz Jiménez** · Desarrollo Web en Entorno Cliente · 2.º DAW · Curso 2026-27

Abre `index.html` con Live Server. Elige una bebida, marca los extras y pulsa **Añadir al pedido**. La × elimina una línea y **Vaciar** borra el pedido completo.

## a) Los módulos

![Cafetería de Gabriel con la consola de Chrome abierta](capturas/a-modulos.png)

La página carga, pero al escribir `crearBebida("cafe")` en la consola aparece `Uncaught ReferenceError: crearBebida is not defined`.
La función se exporta desde `bebidas.js` y se importa en `app.js`. Esa importación solo está disponible dentro del módulo y no crea una función global en `window`.

## b) Especial Gabriel con caramelo

![Dos especiales, uno solo y otro con caramelo](capturas/b-especial.png)

Gabriel tiene siete letras, así que el especial cuesta 1 € + 7 × 0,10 € = **1,70 €**.
El decorador de caramelo suma 0,30 € al segundo especial. Los dos juntos cuestan 1,70 € + 2,00 € = **3,70 €**.

## c) El pedido avisa

![Pedido tras quitar el especial sin caramelo](capturas/c-firma.png)

Al pulsar la × del primer especial, `pintarPedido` deja el de caramelo y baja el total a **2,00 €**. `pintarContador` muestra «1 bebida» y `firmar` escribe «Te atiende Gabriel · 1 bebida».
`anotar` añade el cambio al principio del registro y conserva el aviso anterior de 3,70 €.

## Uso de IA

Se utilizó un asistente de chatGPT para crear Readme.md

> Antes de entregar, indica la herramienta utilizada y describe qué comprobaste, reescribiste o cambiaste personalmente.
