# CalculaTodo

Portal estático y bilingüe (español e inglés) con diez calculadoras. Está construido con HTML, CSS y JavaScript sin frameworks ni servicios de backend. Los cálculos se ejecutan en el navegador.

## Requisitos

- Node.js 20 o superior (se recomienda Node.js 22).
- No requiere dependencias npm externas.

## Desarrollo y verificación

```bash
npm test
npm run build
```

El comando `build` genera las páginas estáticas de las veinte variantes localizadas, actualiza el sitemap y crea `dist/`, que es la carpeta que se publica.

Para probar localmente, ejecutá desde el proyecto:

```bash
npx --yes serve dist
```

También se puede abrir `dist/index.html` directamente, aunque un servidor local reproduce mejor el comportamiento de las rutas absolutas.

## Publicación gratuita en Cloudflare Pages

La versión compilada está en `dist/`.

1. Creá un proyecto de Pages con el método **Direct Upload** en el panel de Cloudflare.
2. Poné como nombre del proyecto `calculatodo` (Cloudflare puede asignar un nombre alternativo si ya está ocupado).
3. Subí la carpeta `dist/` o comprimí su contenido y cargá el ZIP.
4. La dirección resultante tendrá el formato `https://<nombre-del-proyecto>.pages.dev`.

Para publicar actualizaciones desde tu computadora, se puede repetir el Direct Upload. Para despliegues automáticos por cada cambio, conviene crear un repositorio Git y conectar Pages con GitHub. Cloudflare no permite convertir un proyecto de Direct Upload en uno Git-integrated; elegí Git desde el principio si esa automatización es prioritaria.

### URL canónica

El proyecto usa `https://calculatodo.pages.dev` como URL provisional. Antes de generar el paquete final de publicación, usá la URL exacta asignada por Cloudflare:

```bash
SITE_URL=https://TU-PROYECTO.pages.dev npm run build
```

En PowerShell:

```powershell
$env:SITE_URL="https://TU-PROYECTO.pages.dev"; npm run build
```

Esto actualiza canonical, hreflang, sitemap y robots.txt.

## SEO e idiomas

- Español: `/` y `/herramientas/<slug>.html`.
- Inglés: `/en/` y `/en/tools/<slug>.html`.
- Cada versión tiene canonical propio y enlaces `hreflang` recíprocos.
- `sitemap.xml` incluye ambas variantes.
- Enviar el sitemap a Google Search Console una vez publicada la URL definitiva.

## Estructura

- `index.html`, `en/index.html`: portadas ES/EN.
- `assets/tools-data.js`: catálogo y textos originales para los dos idiomas.
- `assets/core.js`: funciones matemáticas puras.
- `assets/tool.js`: interfaz de calculadoras.
- `assets/app.js`: búsqueda, filtros y catálogo.
- `herramientas/`, `en/tools/`: páginas individuales generadas.
- `tests/`: pruebas de cálculos.
- `.github/workflows/ci.yml`: ejecuta pruebas y build en GitHub Actions.
- `dist/`: resultado listo para publicar.

## Antes de monetizar

- Definir un canal de contacto público y real.
- Usar un dominio propio cuando el proyecto valide su audiencia (tiene costo).
- Añadir datos de negocio/propietario y revisar la política de privacidad según el país y los servicios que se incorporen.
- Incorporar publicidad solo luego de obtener aprobación del proveedor y actualizar la política correspondiente.
- No comprar visitas, no usar tráfico artificial y no publicar páginas automatizadas sin utilidad original.

## Límites actuales

- No hay analítica instalada: todavía no medimos visitas reales.
- No hay canal de contacto conectado.
- No hay datos de inflación, cotizaciones ni impuestos en tiempo real: los valores se ingresan manualmente.
- El sitio no guarda ni sincroniza resultados.
- El sitio no tiene cuenta de AdSense ni anuncios activos.
