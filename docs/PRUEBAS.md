# Comprobación de BLOOM

Pruebas de interacción en Chromium automatizado con Playwright. Se usaron ventanas de escritorio y emulación móvil. Se comprobó el proyecto servido por HTTP y el HTML autónomo con recursos incrustados.

## Recorridos para repetir

1. **Portada.** Desplaza 40 píxeles, pulsa «Ver ramos» y comprueba que la colección comienza en el borde superior.
2. **Anatomía.** Entra desde la portada. Selecciona las tres especies, amplía el detalle y cierra con Escape. La flecha final debe llevar a la colección.
3. **Colección.** Pulsa «Te quiero» y verifica que Nocturne pasa al primer puesto. Vuelve a «Todos». Abre cada una de las doce fichas y alterna el detalle con la fotografía completa.
4. **Pedido simulado.** Con la cesta vacía, añade Rosé grande. Los 96 € del ramo y 6 € por entrega en Madrid deben sumar 102 €. Confirma y comprueba el recibo de demostración.
5. **Editor.** En un perfil de navegador nuevo, añade un tallo al ramo inicial de nueve. Deshacer debe devolver nueve y rehacer debe mostrar diez. Elige papel rosa antiguo, cinta pino y anuda el lazo. Guarda el PNG.
6. **Tarjeta.** Pulsa «Dedicar». Escribe nombre, mensaje y firma. Descarga el PNG y cierra la tarjeta. Debe aparecer el ramo con la dedicatoria. Pulsa la caja para cerrarla y abrirla.
7. **Mesa.** Abre el índice lateral y entra en la mesa botánica. Gira un tallo, dispersa las flores y reúnelas. Pasa al atelier y confirma que hay seis tallos. Con el foco sobre el lienzo usa Espacio y una flecha. Añade el ramo a la cesta y recarga para comprobar el borrador.

8. **Paletas.** Cambia los cinco colores y lleva las recetas al atelier. En orden, los totales de cada mezcla son 48, 42, 57, 52 y 45 €. Cada suma incluye 12 € de preparación.
9. **Ingredientes.** Abre los cinco grupos de tres flores. Suma y quita una unidad de cada variedad. Comprueba el desglose en «Ver composición» y el límite de quince tallos.
10. **Flores en casa.** Las tres fotografías deben abrir las fichas de Domingo, Bruma y Lazo burdeos. Elige Jade para una tarjeta y recarga. Debe conservarse Jade en lugar del borrador del atelier.

## Cobertura

- Se probaron recorridos con movimiento normal y reducido. Se revisó la maquetación de portada y atelier desde 320 hasta 1920 píxeles de ancho.
- El HTML autónomo y la versión de servidor se probaron por separado. El almacenamiento local puede variar según la configuración del navegador.
- Queda pendiente contrastar el uso táctil en dispositivos físicos, Safari y Firefox, y medir el rendimiento en equipos de gama baja. Para probar en un móvil real, comprueba especialmente el arrastre de tallos, el teclado al escribir y la descarga de la dedicatoria.
