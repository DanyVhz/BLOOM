# BLOOM · Estudio floral

**Daniel Navarro** · Proyecto personal de diseño y desarrollo web interactivo

[**Visitar BLOOM ↗**](https://danyvhz.github.io/BLOOM/) &nbsp; · &nbsp; [**Diseñar mi ramo ↗**](https://danyvhz.github.io/BLOOM/#atelier)

![Portada de BLOOM con calas burdeos, flores marfil y lazo de satén](docs/portada.jpg)

¿Cómo elegir un ramo si solo sabes lo que quieres decirle a alguien? BLOOM explora dos caminos. Puedes empezar por una ocasión y descubrir una composición del catálogo, o entrar al atelier y colocar las flores a mano. Ambos recorridos terminan con una tarjeta personalizada que puedes guardar.

[English](README.md) · [Recorrido](#recorrido) · [Ejecutar en local](#ejecutar-en-local) · [Pruebas](docs/PRUEBAS.md) · [Créditos](assets/creditos.txt)

## Recorrido

- **Anatomía del ramo.** La cinta marca el paso de la portada al detalle de cada especie. Se puede explorar con el desplazamiento, los controles de navegación o las flechas del teclado.
- **Colección.** Doce ramos con vista de carrusel o catálogo completo, sugerencias por ocasión, fotografías ampliables y dos tamaños por composición.
- **Cuaderno de color.** Cinco paletas para descubrir qué tallos combinan. Al elegir una, el editor carga las mismas especies y cantidades que aparecen en la receta.
- **Atelier.** Quince variedades, entre uno y quince tallos, tres papeles y tres cintas. Se puede mover cada flor, deshacer un cambio o guardar el ramo en PNG.
- **Mesa botánica.** Coloca, gira o cambia los tallos de una composición de seis flores antes de llevarla al editor.
- **Flores en casa.** Tres escenas muestran cómo varía la composición según el espacio y el recipiente. Cada fotografía conduce a la ficha del ramo correspondiente.
- **Regalo.** La dedicatoria acompaña al ramo elegido. La tarjeta se dibuja en el navegador y se descarga como PNG de 1080 × 1350 píxeles.

![Paleta Bruma de abril con espuelas, guisantes y eucalipto](docs/paletas.jpg)

![Atelier de BLOOM con selector de tallos, vista previa y controles de cantidad](docs/atelier.jpg)

## Ejecutar en local

Abre la carpeta del proyecto en VS Code y sirve `index.html` con Live Server. Si ya tienes Python 3, también puedes ejecutar desde la raíz del proyecto el siguiente comando.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre [BLOOM en local](http://127.0.0.1:8000/). Para entrar directamente al [atelier](http://127.0.0.1:8000/#atelier), usa el enlace con `#atelier`. El servidor local permite al lienzo leer los píxeles de las imágenes y crear los PNG. Abrir el archivo fuente directamente con doble clic puede bloquear esta función en algunos navegadores.

### Publicación

El sitio es estático. Conserva la estructura de carpetas y sirve `index.html` desde la raíz. No requiere compilación.

## Decisiones de desarrollo

| Área | Implementación |
| --- | --- |
| Composición | HTML, SVG y una hoja de estilos adaptable. Tipografías y fotografías locales. |
| Movimiento | La posición de la cinta y las flores depende del desplazamiento. Al volver atrás, la composición se reconstruye. |
| Atelier | Canvas 2D ordena los tallos según su posición, reutiliza recortes con sombra y dibuja papel y cinta por capas. |
| Accesibilidad | Botones para las acciones gestuales, foco visible, diálogos nativos y un ajuste para reducir movimiento desde el índice. |
| Persistencia | El navegador conserva el último ramo, la cesta y la preferencia de movimiento en almacenamiento local si está disponible. |

## Mapa del código

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` y `bloom.css` | Contenido, composición, estados visuales y adaptación a pantalla. |
| `motion.js`, `editorial.js` y `satin.js` | Preferencias, índice, entrada, transiciones y curva de la cinta. |
| `scroll.js` | Anatomía, navegación, catálogo, cesta y pedido de prueba. |
| `botanica.js` y `jardin.js` | Recortes botánicos, mesa de flores y apertura del regalo. |
| `cuaderno.js` | Paletas, cantidades y láminas de cada mezcla. |
| `atelier.js` y `card.js` | Editor del ramo, historial y exportación de imágenes. |

## Alcance y créditos

BLOOM representa un estudio ficticio en Madrid. El pedido es una simulación. Los precios y la disponibilidad son ilustrativos. No hay cobros, reservas ni envíos. El texto de la dedicatoria permanece en la página y se incluye en el PNG que el usuario descarga.

Proyecto desarrollado con asistencia de IA. La dirección visual combina imágenes generadas a partir de referencias del proyecto y fotografías de Unsplash. Las fuentes Instrument Sans e Instrument Serif se incluyen con sus licencias [Sans](fonts/sans.txt) y [Serif](fonts/serif.txt). Consulta los [créditos de las imágenes](assets/creditos.txt).
