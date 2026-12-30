# Manos a la Obra

Página web de Manos a la Obra: marcos de puertas y ventanas, soldadura, arreglos del hogar, impermeabilización y poda a domicilio en Bogotá y Cundinamarca.

Hecha con React y Vite.

## Probarla en tu computador

Necesitas Node.js 18 o más nuevo.

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Cambiar los datos del negocio

Todo está en `src/config.js`:

- `NOMBRE`: nombre del negocio.
- `APELLIDO`: si lo llenas (por ejemplo `'Zamudio'`), aparece en naranja debajo del nombre.
- `WHATSAPP`: número de atención, solo números y con el 57.
- `LLAMADAS` y `HORARIO`: si quedan vacíos, no se muestran.

Los servicios, fotos, municipios y preguntas frecuentes están en `src/data.js`.

## Agregar fotos

1. Pon la foto en `public/fotos/` (mejor en .jpg y de unos 1000 px de ancho).
2. Agrega una línea en la lista `fotos` de `src/data.js` con su categoría, el nombre del archivo sin `.jpg` y el texto que debe salir.

## Publicarla gratis con GitHub Pages

1. Crea un repositorio nuevo en GitHub y sube todos estos archivos a la rama `main`.
2. En el repositorio, entra a **Settings > Pages** y en **Source** elige **GitHub Actions**.
3. Cada vez que subas cambios a `main`, la página se publica sola. La dirección aparece en **Settings > Pages** y en la pestaña **Actions**.
