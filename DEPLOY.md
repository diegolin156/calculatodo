# Publicación automática con GitHub + Cloudflare Pages

Esta es la opción recomendada si querés que cada cambio en el repositorio vuelva a publicar el sitio automáticamente.

## 1. Crear el repositorio

1. En GitHub, elegí **New repository**.
2. Nombre: `calculatodo`.
3. Puede ser privado o público.
4. No agregues README, `.gitignore` ni licencia al crearlo: el proyecto ya trae esos archivos.
5. Extraé `calculatodo-codigo-fuente.zip` en tu computadora y subí el contenido de la carpeta `calculatodo` al repositorio, conservando la estructura de carpetas.

## 2. Conectar Cloudflare

1. Abrí **Workers & Pages** en Cloudflare.
2. Creá una aplicación Pages desde un repositorio Git existente.
3. Autorizá la integración de Cloudflare con GitHub y elegí el repositorio `calculatodo`.
4. Configurá la rama de producción como `main`.
5. Build command: `npm run build`.
6. Build output directory: `dist`.
7. Root directory: `/`.
8. Guardá y ejecutá el primer deploy.

Cloudflare Pages admite repositorios Git públicos y privados. Una vez conectado, cada push a la rama de producción inicia un nuevo despliegue.

## 3. Confirmar URL canónica

Cloudflare asignará un subdominio `*.pages.dev`. Cuando conozcas el nombre exacto:

1. Abrí la configuración de builds y añadí la variable de entorno `SITE_URL` con el valor completo, por ejemplo `https://calculatodo.pages.dev`.
2. Volvé a desplegar.

Esto hace que los canonical, los enlaces hreflang, `robots.txt` y el sitemap apunten a la dirección correcta.

## Importante

No elijas **Direct Upload** si la prioridad es el despliegue automático desde Git. Cloudflare indica que un proyecto creado mediante Direct Upload no se puede convertir después en un proyecto conectado a Git; habría que crear otro proyecto.

## 4. Después de publicar

- Abrí la portada en español y en inglés.
- Probá al menos una calculadora de cada categoría.
- Enviá `https://TU-DOMINIO/sitemap.xml` a Google Search Console.
- Configurá un canal real de contacto y actualizá las páginas legales antes de solicitar monetización.
