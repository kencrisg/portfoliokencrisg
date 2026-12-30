# Cristian Castro Gómez · Ingeniero de software

[Ver portafolio](https://cristiancastrodev.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/cristian-jefferson-castro-gomez) · [GitHub](https://github.com/kencrisg) · [Correo](mailto:kencrisgdev@gmail.com)

Desarrollo aplicaciones web y móviles con especial interés en el backend. Trabajo con **NestJS, TypeScript y .NET (C#)** para construir APIs y microservicios. En inteligencia de negocios, diseño procesos de integración de datos y paneles de **Power BI** para que los equipos puedan seguir sus indicadores.

## Proyectos destacados

| Proyecto | Mi contribución |
| --- | --- |
| [Utransfer](./src/content/work/its.md) | Integré un proveedor de *stablecoins* en una billetera digital. Implementé depósitos, retiros y transferencias entre usuarios, desde los microservicios en NestJS hasta la aplicación en React Native. |
| [FindMyFamily](./src/content/work/findmyfamily.md) | Diseñé y desarrollé el backend en .NET que permite solicitar la ubicación de un familiar y consultarla en un mapa desde la aplicación móvil. |
| [Vinculación con la Sociedad](./src/content/work/business/bi-vinculacion.md) | Implementé una plataforma de inteligencia de negocios para que la Universidad Técnica del Norte pudiera analizar y dar seguimiento a sus proyectos de vinculación mediante paneles de Power BI. |
| [Investigación sobre vinculación universitaria](./src/content/work/article.md) | En un artículo derivado de mi tesis, estudié cómo combinar un almacén de datos, estándares de calidad y Power BI para apoyar la toma de decisiones académicas. |
| [BlindShades](./src/content/work/blindshades.md) | Desarrollé un sitio comercial con React, Tailwind CSS y NestJS para que los clientes de un negocio de cortinas pudieran explorar su catálogo y contactar al equipo de ventas. |

## Cómo está construido el portafolio

Este repositorio contiene el código del sitio y las fichas de los proyectos. Usé **Astro 5, TypeScript y CSS** para crear un sitio estático con diseño adaptable y temas claro y oscuro.

[![Vista previa del portafolio de Cristian Castro Gómez](./public/preview.jpg)](https://cristiancastrodev.vercel.app/)

### Desarrollo local

Para ejecutar el sitio, recomiendo Node.js 22 y npm 10.

```bash
git clone https://github.com/kencrisg/portfoliokencrisg.git
cd portfoliokencrisg
npm ci
npm run dev
```

Abre [localhost:4321](http://localhost:4321) o la dirección que indique Astro en la terminal.

Para revisar la versión de producción, ejecuta `npm run build` y luego `npm run preview`. Astro genera los archivos estáticos en `dist/`.

### Actualizar los proyectos

Cada archivo Markdown de [src/content/work](./src/content/work) genera una página en `/work/`. La ruta conserva las subcarpetas del archivo.

1. Crea una ficha con los campos obligatorios `title`, `description` y `tags` definidos en [src/content.config.ts](./src/content.config.ts).
2. Si la ficha incluye una imagen, guárdala en [public/assets](./public/assets) y completa `img` e `img_alt`.
3. Para destacar el proyecto en la portada y en la sección de proyectos, añade su ruta relativa sin la extensión `.md` a la lista `featured` de [src/projects.ts](./src/projects.ts). El orden de la lista determina el de las tarjetas.
