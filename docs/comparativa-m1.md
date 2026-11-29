# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: Copilot Agent, en `FeriaAndina2`.
- Herramienta B: Antigravity, revisada en la carpeta indicada por el usuario. Hay implementación y tests, pero no se obtuvo un resultado de ejecución.

## Comparación
| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | No medido; no hay una duración registrada. | No medido; no hay una duración registrada. |
| Correcciones necesarias | Se documentó un ajuste al redondeo para considerar el signo del total; no hay un conteo registrado. | No hay un historial verificable de correcciones. La implementación revisada usa `Number.EPSILON` y normaliza a `0` un resultado redondeado igual a cero. |
| Tests (¿pasan? ¿cubren casos borde?) | Se escribieron tres casos Vitest: carrito vacío, descuento con redondeo y cantidad negativa. Las comprobaciones directas de comportamiento y sintaxis pasaron; Vitest no se ejecutó porque en `FeriaAndina2` faltan `package.json` y Vitest. | Hay tres casos Vitest equivalentes: carrito vacío, descuento con redondeo y cantidad negativa. `web/package.json` define `vitest run` y Vitest está instalado en esa carpeta; no se ejecutaron los tests en esta inspección de solo lectura, así que su resultado es desconocido. |
| Fidelidad a AGENTS.md | Sin `any`, sin dependencias añadidas y sin leer ni modificar `.env`. | La implementación y sus tests no usan `any`. Los manifiestos incluyen Vitest y otras dependencias; los archivos revisados no permiten atribuir quién las incorporó ni verificar el tratamiento de `.env`. |

## Qué acepté, qué corregí y por qué

En Copilot, se aceptó la implementación tipada de `calcularTotal` y los tres casos de prueba solicitados. Se ajustó el redondeo para aplicar `Number.EPSILON` según el signo del total, evitando sesgar el resultado hacia arriba cuando el total es negativo. No se registraron otras correcciones.

En Antigravity, la implementación recorre los productos, usa cero cuando falta el descuento y normaliza a cero el resultado redondeado que equivale a cero. La carpeta tiene configuración y una instalación local de Vitest; no se ejecutaron pruebas ni se modificó esa carpeta durante esta inspección.

Las pruebas Vitest de Copilot quedaron escritas, pero no pudieron ejecutarse: `FeriaAndina2` no tiene `package.json` ni Vitest instalado. No se agregaron dependencias porque `AGENTS.md` indica no hacerlo sin aviso.

## Un caso borde que el prompt no contemplaba

Una cantidad igual a cero no se rechaza en ninguna implementación: ambas solo lanzan el error para cantidades menores que cero. Con un precio finito, ese producto aporta cero al total. Ninguno de los seis tests revisados cubre este caso.

## Para qué tarea usaría cada herramienta

- **Copilot Agent:** para implementar cambios en el workspace y verificar el comportamiento directamente; eso se realizó en esta tarea. La ejecución de Vitest sigue pendiente de configurar el proyecto.
- **Antigravity:** para tareas donde resulte útil dejar tests Vitest junto con la implementación, siempre que se ejecute el runner antes de dar los tests por aprobados. No hay datos para comparar velocidad ni resultados de ejecución.
