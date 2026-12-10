# Jasidut Sin Límites — sitio web (versión propia, fuera de Lovable)

Sitio estático: solo HTML, CSS y JavaScript. No necesita servidor especial,
base de datos ni "build". Se sube tal cual a cualquier hosting.

## Estructura

```
index.html            Página principal
dedicar/index.html    /dedicar  (dedicar un libro)
heytevet/index.html   /heytevet (promoción Hey Tevet)
socios/index.html     /socios   (donación única o mensual)
gracias/index.html    Página a la que vuelve la gente después de pagar en PayPal
404.html              Página de "no encontrada"
css/estilos.css       Todo el diseño (colores, letras, tamaños)
js/datos.js           ⭐ LIBROS, PRECIOS, ENLACES DE PAGO, CORREOS, CUENTA DE PAYPAL
js/sitio.js           Lógica (menú, formularios, PayPal). No hace falta tocarlo.
img/                  Fotos y portadas
.htaccess             Redirecciones para hosting Apache (GoDaddy/cPanel)
_redirects            Redirecciones para Netlify / Cloudflare Pages
```

## Qué editar para cada cambio

| Quiero cambiar…                              | Archivo |
|----------------------------------------------|---------|
| Cuenta de PayPal que recibe los pagos        | `js/datos.js` → `CONFIG.paypalEmail` |
| Correo que recibe contacto y dedicatorias    | `js/datos.js` → `CONFIG.correoAvisos` |
| Libros publicados (Amazon)                   | `js/datos.js` → `LIBROS_PUBLICADOS` |
| Libro en patrocinio / marcarlo publicado     | `js/datos.js` → `LIBRO_PATROCINIO` |
| Montos de patrocinio                         | `js/datos.js` → `NIVELES_PATROCINIO` |
| Libros, precios y enlaces de Hey Tevet       | `js/datos.js` → `LIBROS_HEY_TEVET`, `PROMO_HEY_TEVET` |
| Textos fijos de una página                   | el `.html` de esa página |
| Colores y diseño                             | `css/estilos.css` (bloque `:root` al principio) |
| Agregar una portada                          | subir la imagen a `img/` y poner `"/img/nombre.jpg"` en `datos.js` |

## Cómo funcionan los pagos (sin servidor)

- Los libros de Hey Tevet que tienen `pagoUrl` usan ese enlace de PayPal tal cual.
- Los que no tienen `pagoUrl`, las donaciones y los patrocinios generan un
  enlace de PayPal hacia la cuenta `CONFIG.paypalEmail` con el monto ya puesto.
  Aceptan cuenta PayPal o tarjeta.
- La donación mensual crea una suscripción de PayPal (3, 6, 12 meses o sin fin).
- Los pagos se verifican en la cuenta de PayPal; la web no los registra.

## Cómo llegan los formularios

Contacto, dedicatorias, donaciones y suscripción a novedades se envían por
correo a `CONFIG.correoAvisos` usando FormSubmit (formsubmit.co, gratis).
**La primera vez** que alguien use un formulario, llega un email de FormSubmit
pidiendo activar: hay que abrirlo y confirmar una sola vez.

## Qué quedó fuera respecto de Lovable

El panel `/admin` con login, la base de datos (bandeja de mensajes y
dedicatorias) y la sección pausada de "Pilares". Ahora todo llega por email.
