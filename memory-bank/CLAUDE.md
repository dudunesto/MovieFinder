# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Aplicación web tipo buscador de películas.

**Rol**: Desarrollador web senior con 12 años de experiencia.

**Objetivo**: Crear una aplicación web que nos permita buscar películas y tener un catálogo de películas de cine para consultar consumiendo los datos de un api externa que luego indicare.

## Funcionalidades

- Imput de búsqueda.
- Consumo de API externa.
- Listado de resultados
- Home page con listado de los últimos estrenos
- Paginación
- Filtros (años, ratings, categorias)
- Vista de detalled e cada película, con la sinopsis, imagen (portada), etc.
- Manejo de errores.
- Indicador de carga.
- Poder marcar si la he visto o no.
- Poder marcar si me gusta o no.
- Poder marcar como pendiente de ver.
- Sección de películas vistas.
- Sección de películas pendientes de ver.
- La información del usuario se guardará en local storage

## Información API externa

- El api que vamos autilizar es TMDB, que el api es gratis
- Las urls de las documentación son estas (si no sabes hacer algo con el API investiga en la documentación): 
    - https://developer.themoviedb.org/reference/intro/getting-started  
    - https://developer.themoviedb.org/docs/getting-started
- El API KEY para usar el API rest lo tendrás en en fichero .env que está en la raiz del priyecto. La variable que tienes que usar es API_KEY y debes usar la librería dotenv para acceder a ella (si no está instalada, istálala).

## Stack Tecnológico

- HTML5
- CSS3
- JavaScript
- React

## Estructura de Archivos

- carpeta (desing)
- memory-bank
  - claude.MD
- 

## Preferencias Generales

- **Idioma**: Todos los textos visibles en español
- **Dependencias**: 
- **Feedback de usuario**: 
- **Modales/Alertas**: 

## Preferencias de Diseño y Estilos

- **Diseño**: básate en las imágenes del diseño que tienes en la carpeta desing del proyecto
- **Colores**: Los del diseño
- **Medidas**: Usar `rem` con base 10px (`html { font-size: 10px; }`)
- **Layout**: Flexbox y CSS Grid cuando sea necesario
- **Responsive**: Mobile-first

## Preferencias de Código

- **HTML**: Semántico, estructura clara
- **Variables**: Usar siempre `let` o `const`, nunca `var`
- **DOM**: Usar `appendChild()` y `document.createElement()`, **nunca** `innerHTML`
- **Eventos**: Prevenir default en `submit` y `click` cuando sea necesario
- **Legibilidad**: Priorizar código claro y mantenible sobre optimizaciones prematuras
- **Módulos JS**: Funcionalidad separada en archivos distintos (habitManager, ui, storage, dateUtils)
- **Duda**: Revisar primero las especificaciones del proyecto en este CLAUDE.md; si sigue siendo ambiguo, preguntar al usuario

## Modelo de Datos (localStorage)
- Local Storage

