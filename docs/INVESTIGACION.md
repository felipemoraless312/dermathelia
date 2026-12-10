# Investigación y registro de fuentes

Fecha de consulta: diciembre de 2026.

## 1. Presencia digital de la clínica

| Fuente | URL | Qué aporta |
|---|---|---|
| Sitio de la clínica (Shopify) | https://dermathelia.myshopify.com | Marca DERMATHELIA, dirección, teléfonos, WhatsApp, correo, horarios (contradictorios), misión/visión, «más de 30 años», servicios faciales/corporales/capilares, logotipo y fotografías reales |
| Linktree oficial | https://linktr.ee/dermathelia | Facebook, Instagram, reseñas de Google, Google Maps, COFEPRIS y cédulas |
| Facebook | https://www.facebook.com/Dermathelia | Página «Dermathelia, Dra. Fanny Kramski Soto · Tuxtla Gutiérrez». El contenido no es accesible sin sesión |
| Instagram | https://www.instagram.com/dermatheliaclinica/ | Enlazado desde Linktree |
| Doctoralia | https://www.doctoralia.com.mx/perfil/fanny-kramsky-soto-2 | Formación, certificación No. 451, lista de padecimientos y procedimientos, pacientes adultos y niños, coordenadas |
| Banner oficial (en el sitio) | BANNER_DERMATHELIA_2 | «Clínica y Farmacia Dermatológica», «Enfermedades de piel, cabello y uñas», retrato con nombre de la doctora |

Multiestética (HTTP 451) y Allbiz (HTTP 403) no se pudieron consultar.

## 2. Información verificada (publicada en el sitio)

- **Marca:** Dermathelia, Clínica y Farmacia Dermatológica (razón social Dermathelia S.A. de C.V.).
- **Dirección:** Boulevard San Cristóbal 139, Col. Moctezuma, C.P. 29030, Tuxtla Gutiérrez, Chiapas.
- **Teléfonos:** 961 600 0540 y 961 688 2417. **WhatsApp:** 961 279 8292. **Correo:** dermatheliachiapas@gmail.com.
- **Credenciales:** COFEPRIS 213301202A0101; cédula profesional 1385005 (UANL); cédula de especialidad 3271675. Coinciden entre lo que proporcionó el cliente y Linktree.
- **Formación:** UANL; posgrado en Dermatología, Micología y Leprología en el Centro Dermatológico «Dr. Ladislao de la Pascua»; Maestría en Docencia e Investigación (UNACH); diplomados en dermatología cosmética y láser.
- **Servicios:** solo los publicados en Doctoralia y en el sitio de la clínica (ver `app/data/servicios.ts`, con la fuente en cada línea).
- **Fotografía de la doctora:** retrato publicado por la clínica. Se cotejó con el banner oficial, que muestra su nombre y retrato, y con el bordado de la bata.

## 3. Pendiente de confirmar con la clínica

1. **Consejo certificador.** El brief dice «Consejo Nacional de Dermatología». La clínica, su banner y Doctoralia dicen **«Consejo Mexicano de Dermatología», No. 451**. Doctoralia menciona además una «recertificación». El sitio usa «Consejo Mexicano»; para cambiarlo basta editar `doctora.certificacion` en `app/data/clinica.ts`.
2. **Horarios.** El inicio del sitio actual dice L–V 10–21 h, Sáb 11–21 h, Dom 11–17 h; la página de contacto dice L–V 10–20 h, Sáb 10–14 h. **No se publican** hasta confirmarlos.
3. **Ortografía del apellido.** «Kramsky» aparece en el sitio, Doctoralia y el banner; «Kramski» en Facebook y Linktree. Se usa «Kramsky».
4. **Significado del número COFEPRIS.** Se muestra como «número publicado por la clínica», sin atribuirle un tipo de permiso.
5. **Dominio definitivo** (`NUXT_PUBLIC_URL_PUBLICA`).
6. **Logotipo vectorial.** El monograma se redibujó en SVG a partir del PNG publicado. Conviene sustituirlo por el original.
7. **Fotografías en alta resolución.** Las del sitio actual miden como máximo 1200 px. Algunas son recortes de un collage de 600 px. Conviene pedir los originales y la autorización expresa de uso.
8. **Aviso de privacidad.** Es un borrador para revisión jurídica.
9. **Farmacia.** No se publican marcas, inventario ni disponibilidad. En las fotos se ve publicidad de una marca dermocosmética, pero el sitio no la presenta como producto disponible.
10. Faltan precios, aseguradoras y testimonios. No se publican.

## 4. Fotografía

**Real (clínica):** doctora, fachada, recepción y cinco cabinas o consultorios, tomados de las fotos del sitio de la clínica. Se retocaron solo en color y recorte.

**Ilustrativa (Pexels, Licencia Pexels, uso libre):** se usan solo para conceptos (piel, textura, luz, producto). Ninguna se presenta como la clínica, su equipo o sus pacientes, y no se usan imágenes de otras clínicas. La lista completa, con autor y URL, está en `app/data/creditos.ts` y se publica en `/creditos`.

Unsplash se descartó porque su protección contra bots impide descargar de forma automatizada y verificable.

## 5. Referencias de dirección artística

Se revisaron clínicas boutique de París y de España: Skin Marceau (París 16e, dermatología, láser y estética), Maison Abeille (París 16e), Dermatoclinic (Madrid y Barcelona), INEDerm (Barcelona) y AB derma, de Paralelo Estudio (Madrid, interiorismo). También se consideró el lenguaje habitual de las marcas dermocosméticas europeas.

Rasgos que se tomaron como principios, no como copia:

- mucho espacio en blanco;
- titulares en serif ligera con acentos en cursiva;
- paleta mineral cálida;
- fotografía con luz natural lateral y piel sin retoque excesivo;
- navegación discreta con una sola llamada a la acción (la cita);
- secciones numeradas y filetes finos;
- arquitectura mediterránea: arcos, yeso y sombras.

## Ampliación (segunda entrega)

### Nuevas fuentes
- `https://dermathelia.myshopify.com/pages/lo-que-hacemos`: trayectoria de la doctora (Hospital General Regional «Dr. Pascasio Gamboa», Centro Médico «Gómez Maza», docencia en UNACH e IECH) y padecimientos que se atienden.
- `/pages/tratamientos-faciales`, `/pages/tratamientos-corporales` y `/pages/tratamientos-capilares`: procedimientos y equipos (OxyGeneo, Hydrofacial, microdermoabrasión, peeling, micropunción/Nanopore, Acupulse CO2, M22, Alma Q, Soprano Ice Platinum, Skin Vision, Accent Prime, FotoFinder, crioterapia, carboxiterapia, péptidos biomiméticos).
- `/collections.json`: marcas de la farmacia (SkinCeuticals, Cederm, Skin Therapy y Medlight).

### Criterios
- Las descripciones se reescribieron en tono informativo. Se omitieron promesas como «elimina» o «resultados rápidos», así como los tiempos de recuperación.
- Las páginas de tratamientos son de 2020. **Hay que confirmar con la clínica si cada equipo sigue en uso.**
- No se publican precios: los de la tienda son valores de relleno. Tampoco se publica inventario.
- Las marcas aparecen sólo como texto, sin logotipos.
- No se usaron las imágenes de la tienda (licencia desconocida). Las fotos de procedimientos son de Pexels, figuran como ilustrativas y sus créditos están en `app/data/creditos.ts` y en /creditos.

## Tercera entrega: identidad de la marca, promociones y procedimientos

### Fuentes nuevas, entregadas o publicadas por la clínica
- `promos_diciembre/*.jpg`: campaña de diciembre 2026. Precios, vigencia y condiciones se transcribieron en `app/data/promociones.ts`.
- `promos_diciembre/Captura de pantalla 2026-12-09 *.png`: «Conoce nuestros servicios», la lista vigente de servicios y marcas. Es la **fuente principal** de `servicios.ts` y `farmacia.ts`.
- Instagram @dermatheliaclinica (perfil público): 8 publicaciones propias en `public/img/redes/`.
- Logotipo original de la clínica, en versiones clara y dorada (`public/img/marca/logo-*.webp`).
- Logotipos de marcas: recortados de las piezas de la clínica y pasados a un solo color (`public/img/marcas/`).

### Cambios de contenido
- Nanopore es una pluma de micropunción (Medi+Derma), no un láser; se corrigió.
- Se retiraron Alma Q, hilos de sustentación y carboxiterapia capilar porque no aparecen en el material de 2026.
- Se añadieron: HIFU (Ultraformer III), Accentuate, Radiesse/Ellansé/Sculptra, bioestimuladores, revitalizadores, FCells, MesojetGun (Toskani), electroporación, Hollywood Peel, HidraSkin y dermatología pediátrica.
- `app/data/procedimientos.ts`: explicación general de cada procedimiento. **Requiere revisión médica de la doctora antes de publicar.**

### Identidad visual
- Colores tomados de la marca: morado y lila (franja institucional y monograma), dorado (logotipo), rosa (publicaciones) y azul rey como acento puntual.
- Tipografía: Montserrat, la de sus piezas; Cormorant Garamond y Allura para el trazo manuscrito que usan en redes.
