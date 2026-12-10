# BudgetEase — Conference Expense Planner

Proyecto práctico de IBM Skills Network completado a partir de `ibm-developer-skills-network/conference_event_planner`.

## Ejecutar

```sh
npm ci
npm run preview
```

En Skills Network: **Launch Application**, puerto **4173**. Desarrollo: `npm run dev -- --host`. Comprobaciones: `npm test`, `npm run lint`, `npm run build`.

## Actividades implementadas

1. Entorno React/Vite y copia del repositorio.
2. Componentes App, AboutUs, ConferenceEvent, QuantityCard, ItemsDisplay y TotalCost.
3. Salones con cantidades no negativas y máximo de tres auditorios, aplicado en Redux y en la interfaz.
4. Cinco equipos adicionales con controles de cantidad y subtotal.
5. Cuatro comidas independientes, calculadas por número de personas (mínimo una).
6. Tabla con nombre, coste unitario, cantidad y subtotal de los productos seleccionados.
7. Modal accesible con total general, subtotales, cierre mediante Escape y retorno al planificador.
8. Pruebas de reglas de negocio, revisión estática y compilación. Caso de referencia: dos salas de presentación, dos proyectores, un micrófono, desayuno y almuerzo para diez personas = **$2,995**.

Los precios y nombres corresponden al laboratorio. La interfaz conserva el inglés para facilitar la comparación con la guía. Redux Toolkit administra las selecciones; hooks administran asistentes y visibilidad. La estimación se reinicia al recargar, como en el ejercicio. No se realizan reservas ni cobros.

Las ilustraciones SVG son originales y están incluidas en el código, sin imágenes externas. Se corrigieron el espacio que impedía limitar auditorios, el HTML inválido y el comando preview para admitir Windows.

## Publicación

La carpeta `docs` contiene la compilación estática. GitHub Pages puede publicarla desde `main`, carpeta `/docs`. Después de cambios, ejecutar `npm run build` y copiar el contenido de `dist` a `docs`. La configuración `base: './'` admite el laboratorio y GitHub Pages.

Código base IBM con licencia Apache-2.0; se conserva LICENSE.
