# Mi álbum de cartas

Aplicación web instalable (PWA). HTML y JavaScript sin dependencias ni compilación.

## Probarla
- En el ordenador: abre `index.html` con el navegador.
- Como web local: `python3 -m http.server 8080` en esta carpeta y entra en http://localhost:8080

## Usarla en el móvil
Hay que publicarla con HTTPS. Con GitHub Pages (gratis):
1. Crea un repositorio público y sube los archivos de esta carpeta.
2. Settings > Pages > Deploy from a branch > `main`, carpeta `/ (root)`.
3. Abre la dirección en el móvil y elige «Añadir a pantalla de inicio» o «Instalar aplicación».

Tu colección no se sube al repositorio: vive en el navegador de cada dispositivo.
El ordenador y el móvil no se sincronizan solos. Se pasa de uno a otro con la copia de seguridad.

## Conectar Google Drive (opcional)
1. En https://console.cloud.google.com crea un proyecto y activa «Google Drive API».
2. Configura la pantalla de consentimiento (usuarios externos) y añádete como usuario de prueba.
3. Crea unas credenciales «ID de cliente de OAuth» de tipo «Aplicación web».
4. En «Orígenes de JavaScript autorizados» pon tu dirección, por ejemplo `https://usuario.github.io` (y `http://localhost:8080` para pruebas).
5. Pega el ID de cliente en la pestaña Copia. No hace falta el secreto, no lo pegues en ningún sitio.

El permiso que se pide es `drive.file`: la aplicación solo ve los archivos que crea ella.

## Fotos
Las cartas occidentales se muestran en inglés y las asiáticas en japonés. Salen de TCGdex y, si allí no están, de Scrydex. Cada una se descarga la primera vez que la ves y queda guardada en el dispositivo (solo en la versión publicada).
No las subas al repositorio: son imágenes con derechos.

## Datos
- Catálogo y precios: https://tcgdex.dev
- Cada álbum guarda sus propias cartas en `own`: idioma, variante, copias y, si lo escribes, tu precio. `cards` solo es la ficha y el precio de cada carta.
- Cardmarket no separa el precio por idioma en las cartas occidentales. Las japonesas sí van aparte.
