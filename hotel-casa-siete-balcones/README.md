# Hotel Casa Siete Balcones — Sitio web

Sitio de una sola página separado por carpetas de secciones, con el logo
oficial del hotel incorporado (navbar, footer y favicon).

## Estructura

```
hotel-casa-siete-balcones/
├── index.html              ← página completa, generada con build.py
├── build.py                ← ensambla index.html desde las secciones
├── plantilla/
│   └── base.html           ← <head>, wrapper y marcador <!-- SECCIONES -->
├── assets/
│   ├── css/estilos.css     ← estilos globales
│   ├── js/main.js          ← idioma ES/EN, reservas por WhatsApp, hovers
│   └── img/
│       ├── logo.png        ← logo vectorizado del PDF (alta resolución)
│       └── logo-nav.png    ← versión ligera para navbar y favicon
└── secciones/              ← una carpeta por sección, en orden
    ├── 01-navbar/navbar.html
    ├── 02-hero/hero.html
    ├── 03-la-casa/la-casa.html
    ├── 04-habitaciones/habitaciones.html
    ├── 05-reservar/reservar.html
    ├── 06-servicios/servicios.html
    ├── 07-galeria/galeria.html
    ├── 08-ubicacion/ubicacion.html
    └── 09-footer/footer.html
```

## Cómo editar

1. Modifica el archivo de la sección que quieras en `secciones/`.
2. Regenera la página completa:

   ```bash
   python3 build.py
   ```

3. Abre `index.html` en el navegador.

Las secciones se insertan en orden alfabético de carpeta (por eso el
prefijo numérico `01-`, `02-`, …). Para agregar una sección nueva, crea
una carpeta con el número que le corresponda y un `.html` adentro, y
vuelve a correr `build.py`.
