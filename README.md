# Dermathelia · Clínica y Farmacia Dermatológica Dra. Fanny Kramsky Soto

Sitio institucional de la clínica, en Tuxtla Gutiérrez, Chiapas.

Arquitectura tomada de **FEACOMECH**: Nuxt 4, Nuxt UI 4 y Tailwind 4 (tokens en `@theme`), con fuentes servidas localmente (`@nuxt/fonts`), iconos Lucide, View Transitions, la directiva `v-revelar`, el composable `useCompartir`, y `sitemap.xml` y `robots.txt` como rutas del servidor. Lleva la misma configuración de despliegue en Vercel. No tiene base de datos ni plataforma privada: el sitio **se genera estático**.

Investigación, fuentes, licencias y datos por confirmar: [`docs/INVESTIGACION.md`](docs/INVESTIGACION.md).

## Uso

```bash
npm install
npm run dev        # http://localhost:3002
npm run generate   # sitio estático en .output/public
npm run typecheck
```

Variable de entorno (ver `.env.example`): `NUXT_PUBLIC_URL_PUBLICA`. Es el dominio definitivo y se usa para los enlaces absolutos al compartir, el sitemap y los datos estructurados.

## Estructura

```
app/
  data/          CONTENIDO (única fuente): clinica.ts, servicios.ts, instalaciones.ts,
                 navegacion.ts, creditos.ts, fotos.json (manifiesto de imágenes)
  components/
    marca/       Monograma y logotipo
    sitio/       Piezas compartidas: encabezado, pie, galería, visor, mapa, credenciales…
    inicio/      Secciones del inicio (portada, enfoque, servicios, doctora, filosofía,
                 instalaciones, farmacia, contacto)
    Foto.vue     Imagen responsiva AVIF/WebP con varios anchos
  pages/         /, /servicios, /servicios/[slug], /la-doctora, /instalaciones, /contacto,
                 /aviso-de-privacidad, /creditos
  composables/   useCompartir (SEO / Open Graph)
  plugins/       v-revelar (aparición al desplazarse; respeta «reducir movimiento»)
  assets/css/    main.css: paleta, tipografía, componentes de marca y animaciones
server/routes/   sitemap.xml, robots.txt
public/img/
  concepto/      fotografía ilustrativa (Pexels) en AVIF/WebP
  clinica/       fotografía real publicada por la clínica, en AVIF/WebP
  marca/         imagen para compartir e iconos
```

Para cambiar teléfonos, horarios, servicios o credenciales se edita solo `app/data/`. Los componentes no contienen datos.

- **Horario:** se publica al poner `clinica.horario.verificado = true` en `app/data/clinica.ts`.
- **Citas:** no hay sistema de reservas. Todos los botones abren WhatsApp con un mensaje inicial (`enlaceWhatsapp()`).

## Identidad visual: «Luz mediterránea»

| Token | Valor | Uso |
|---|---|---|
| marfil | `#F7F3EC` | fondo principal |
| lino | `#EFE8DD` | secciones alternas |
| arena | `#E3D7C6` | superficies (mapa) |
| piedra 600 / 900 | `#6E665D` / `#2A2623` | texto secundario / tinta |
| cobre 400 / 600 | `#C8834F` / `#96603D` | color del logotipo / acento accesible |
| salvia 500 | `#8E977F` | detalle de calma (reservado) |

- **Tipografía:** Cormorant Garamond (300–600, con cursiva) para los titulares y Manrope para el texto y la interfaz.
- **Motivo de firma:** el **arco**, en marcos de imagen y en el mapa.
- **Recursos editoriales:** secciones numeradas, filetes finos y un grano fotográfico sutil sobre los fondos lisos.

## Imágenes

Las fotos se procesaron fuera del proyecto con *sharp* (sin añadirlo como dependencia):

- recorte;
- ajuste de color común, cálido y algo desaturado, para que las fotos reales convivan con la paleta;
- AVIF y WebP en anchos de 480 a 1800 px.

El color dominante de cada foto, en `fotos.json`, sirve de fondo mientras carga. Para añadir una foto hay que generar sus variantes con el mismo patrón `nombre-ANCHO.avif|webp` y registrarla en `fotos.json` y en `creditos.ts`.
