# Sitio web – I.E. N.° 30005 «San Francisco de Asís» – Palián, Huancayo

Sitio estático (HTML + CSS + JavaScript) con estilo iOS, sin base de datos.

## Cómo verlo

- **Rápido:** abra `index.html` con doble clic. Todo funciona, salvo la instalación como app, que necesita un servidor.
- **Publicarlo gratis:** suba la carpeta completa a GitHub Pages, Netlify o Cloudflare Pages. Así funciona también como app instalable (botón «Agregar a pantalla de inicio» en el iPhone).

## Páginas

| Página | Qué incluye |
|---|---|
| `index.html` | Portada con foto, widgets (próximo evento con cuenta de días, abierto/cerrado, matrícula, WhatsApp), cifras, niveles, carrusel y avisos |
| `colegio.html` | Presentación, patrono e insignia, misión, visión y valores |
| `equipo.html` | Director y áreas de atención; cada área abre WhatsApp con su consulta |
| `oferta.html` | Inicial y Primaria (pestañas), **calculadora de grado**, pasos de matrícula, **lista de útiles** marcable e imprimible |
| `galeria.html` | Fotos con filtros y visor (flechas, teclado y deslizar con el dedo) |
| `familias.html` | **Calendario** con cuenta regresiva, preguntas frecuentes con buscador y enlaces oficiales |
| `ubicacion.html` | **Google Maps** incrustado, ruta en Google Maps y Waze, copiar dirección, compartir ubicación |
| `contacto.html` | Accesos directos a WhatsApp, horario con estado en vivo, copiar número y formulario que arma el mensaje |

En todas las páginas:
- Barra translúcida y, en celular, barra de pestañas inferior (Inicio, Niveles, Galería, Llegar, Más).
- Buscador del sitio (lupa o Ctrl+K).
- Modo oscuro (se recuerda).
- Botón «Compartir».
- Botón flotante de WhatsApp.

## Cambiar datos: `js/config.js`

- `WHATSAPP_NUMERO` y `WHATSAPP_VISIBLE`: el número oficial. Hoy es **935 639 179, provisional**.
- `DIRECCION`, `LAT` y `LNG`: dirección y coordenadas del mapa.
- `HORARIO`: días y horas de atención. El estado «Abierto/Cerrado» usa la hora de Perú.
- `EVENTOS`: el calendario escolar. El widget «Próximo» y la cuenta regresiva se actualizan solos.
- `FOTO_DIRECTOR`: la ruta de una foto del director, si se autoriza.

## Logo y fotos

- `img/logo.svg` es una recreación vectorial de la insignia que se recibió. Para usar el archivo original, guárdelo como `img/logo.svg` o `img/logo.png` y cambie la ruta en los HTML.
- `img/fotos/` contiene **fotos referenciales libres de Unsplash** (licencia Unsplash, uso gratuito). Para usar fotos reales del colegio, **reemplace cada archivo con otro del mismo nombre** (JPG, de unos 1200 px de ancho). Use solo fotos de estudiantes con autorización escrita de sus padres.

### Créditos de las fotos (Unsplash)

| Archivo | Autor |
|---|---|
| aula-inicial.jpg | Rewired Digital |
| aula-primaria.jpg, recursos.jpg | Far Chinberdiev |
| docente.jpg | AMONWAT DUMKRUT |
| taller.jpg | Yegor Makarenko |
| educacion-fisica.jpg | Praveen Maleesha |
| lectura.jpg | Frágil y fugaz |
| cultura.jpg | Ben Ostrower |
| ambiente-inicial.jpg | Camila Mofsovich |
| companeros.jpg | Jorge Cortés |
| inicial-mesa.jpg | Anna Zwiefel |

## Datos por confirmar con la Dirección

- Número oficial de WhatsApp.
- Horario de atención.
- Coordenadas exactas del local.
- Nombre del director.
- Reseña histórica.
- Misión y visión (textos propuestos).
- Fechas del calendario 2027.
- Lista de útiles oficial.
