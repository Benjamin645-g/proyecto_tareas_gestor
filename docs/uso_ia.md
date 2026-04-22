Uso de Inteligencia Artificial en el Proyecto

Este documento explica cómo se utilizó **Microsoft Copilot** como apoyo en el desarrollo del proyecto **Gestor de Tareas** para la asignatura *Diseño y Desarrollo Web + IA*.

---

## Modelo utilizado
- Herramienta: **Microsoft Copilot (IA generativa de Microsoft)**  
- Contexto: Asistente conversacional integrado en el flujo de trabajo académico.  
- Función: Resolver dudas, corregir errores y orientar sobre buenas prácticas y rúbrica.

---

## Prompts utilizados

1. Porque no funcionan las alertas?
2. Me puedes revisar mi html y ver si esta bien estructurado semanticamente?
3. El README.md como lo tengo que documentar?  

## Respuestas de la IA

- Me explicó que las validaciones estaban todas en una sola condición y que debía separarlas para cada campo del formulario.
- Me dijo que estaba bien, pero faltaban algunos `id` específicos y los `span` con clase `contador` dentro de los títulos de las columnas.
- Me explicó que debía incluir título, descripción, estructura de carpetas, funcionalidades, instrucciones de uso y tecnologias.

## Ajustes manuales realizados
- Reescribí las validaciones con `alert()` individuales para descripción, prioridad y fecha, lo que hizo más claro el código y cumplió mejor con la rúbrica
- Agregué los `id` correctos (`pendientes`, `en-progreso`, `completadas`) y añadí los `span` con clase `contador` en cada columna.
-  Redacté mi propio README.md con esas secciones y añadí una captura para mostrar que cumpli con la rubrica.

## Reflexión crítica
- La IA me ayudó a resolver dudas, dar ejemplos y ordenar la documentación.  
Gracias a eso pude avanzar más rápido y con más claridad. Sin embargo, el código y la organización final los hice yo, siguiendo la rúbrica y las decisiones que tomaba, 
la IA fue un gran apoyo para guiarme en lo que tenia que hacer.