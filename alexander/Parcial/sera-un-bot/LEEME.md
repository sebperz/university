# ¿Será un bot?

Juego interactivo para aprender a leer las señales que distinguen una cuenta automatizada o coordinada de una persona real. Es un prototipo académico: todos los perfiles son simulados.

## Cómo jugar

Cada caso muestra un perfil con seis pistas, una por familia de señales:

- Perfil: quién dice ser.
- Tiempo: cuándo y cuánto publica.
- Contenido: qué dice y cuánto se repite.
- Red: con quién se conecta.
- Plataforma: cómo publica.
- Contexto: para qué aparece.

Solo puedes abrir tres. En cada una decides si el dato es una señal de automatización. Al final das un veredicto: operada, humana o no se puede saber.

Hay dos modos:

- **Caso del día:** un caso determinista según la fecha, un intento, resultado compartible.
- **Ilimitado:** rondas de cinco casos, repetibles.

No hay racha, ranking ni cuentas de usuario. El progreso del día se guarda en `localStorage`.

## Archivos

```
index.html      el juego
estilos.css     todo el diseño, sin dependencias externas
casos.js        banco de casos (el contenido editable)
app.js          lógica del juego
assets/fonts/   IBM Plex Sans, servida localmente
```

No hay build, ni `npm install`, ni servidor. Abre `index.html` con doble clic y funciona.

## Cómo editar los casos

El prototipo incluye doce casos: siete operadas, tres humanas y dos sin evidencia suficiente. Esa mezcla evita que el juego enseñe a sospechar de todo.

Los casos viven en `casos.js`, dentro de `window.CASOS`. Cada caso tiene este shape:

```js
{
  id: 11,
  titulo: 'Título corto',
  foco: 'Perfil',
  perfil: {
    nombre: 'Nombre visible',
    handle: '@usuario',
    bio: 'Texto de la bio',
    seguidores: 1200,
    siguiendo: 300,
    posts: 640,
    creada: 'en 2024',
    avatar: 'persona',   // persona | logo | paisaje
    tono: 'azul'         // naranja | rojo | azul | verde | morado | gris
  },
  tabs: [ /* exactamente seis, una por familia */ ],
  veredicto: 'operada',  // operada | humana | no-concluyente
  cierre: 'Frase que aparece al final del resultado.'
}
```

Cada pestaña:

```js
{
  familia: 'contenido',
  titulo: 'Texto repetido',
  dato: 'Lo que se observa.',
  metricas: [['Etiqueta', 'Valor']],  // opcional
  cita: 'Texto entre comillas.',        // opcional
  barras: [0, 1, 2],                   // opcional, 24 valores de 0 a 10
  senal: true,
  fuerza: 'fuerte',                    // fuerte | debil, solo si senal es true
  explica: 'Por qué es o no es una señal.',
  noPrueba: 'El límite de esa señal.'
}
```

Las seis familias deben estar una vez por caso: `perfil`, `tiempo`, `contenido`, `red`, `plataforma`, `contexto`.

## Publicar en GitHub Pages

1. Crea el repositorio nuevo y sube esta carpeta.
2. En GitHub, entra a Settings > Pages.
3. Elige la rama `main` y la carpeta raíz.
4. La página queda en `https://tu-usuario.github.io/tu-repo/`.

Si prefieres no usar Git, también puedes arrastrar la carpeta a Netlify Drop.

## Límites del prototipo

El juego no detecta bots ni contenido generado por IA. Enseña a leer señales y a distinguir entre indicios y pruebas. Ninguna señal aislada confirma nada, y por eso existe la opción "no se puede saber".

No se usan cuentas reales, no se scrapea ninguna plataforma y no se guardan datos personales.

## Créditos

Electiva Complementaria 1 · Universidad Simón Bolívar, sede Cúcuta.
Profesor Alexander Calero · Juan Sebastian Perez Galvis.
