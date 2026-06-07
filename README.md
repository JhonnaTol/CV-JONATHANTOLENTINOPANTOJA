# CV Online

Plantilla de CV online editable para Jonathan Eusebio Tolentino Pantoja.

## Archivos principales

- `index.html`: encabezado, secciones principales, contacto y pie de pagina.
- `styles.css`: diseno visual azul noche, contraste de tarjetas y adaptacion a celular.
- `script.js`: datos editables para experiencia, practicas, formacion, competencias, licencias y referencias.
- `cv.pdf`: archivo que se descarga desde el boton "Descargar CV PDF".
- `foto-perfil.jpeg`: foto usada en el encabezado y junto al nombre.
- `fondo-sistemas.png`: imagen de fondo tecnologica del bloque principal.

## Como actualizar tu informacion

1. Abre `index.html` si quieres cambiar textos fijos del encabezado, perfil principal, contacto o footer.
2. Abre `script.js` y edita las listas dentro de `cvData`.
3. Agrega mas experiencias copiando un bloque dentro de `experience`.
4. Agrega cursos o certificaciones copiando un bloque dentro de `education`.
5. Agrega nuevas competencias dentro de `skillsGroups`.
6. Si actualizas tu CV en PDF, reemplaza `cv.pdf` por la version nueva.

## Imagenes

Para cambiar la foto de perfil, coloca tu imagen en esta carpeta con el nombre `foto-perfil.jpeg`.
Si ya habias cargado una foto desde el navegador, esa version guardada puede seguir apareciendo por `localStorage`.

Para usar el fondo tecnologico del inicio, guarda la imagen como `fondo-sistemas.png` en esta carpeta.

## Como verlo

Abre `index.html` en tu navegador. No necesitas instalar nada para esta primera version.
