# Simulación — Universidad Nacional de Loja

| | |
| --- | --- |
| **Asignatura** | Simulación |
| **Docente** | Ing. José Guamán |
| **Estudiante** | Alejandro Padilla |

Repositorio con las prácticas (APE) y actividades autónomas (AA) de la asignatura, organizadas por unidad.

## Prácticas

| Unidad | APE | Tema | Carpeta |
| --- | --- | --- | --- |
| 1 | 1 | Construcción y simulación computacional de un modelo matemático (índice de lluvia) | [unidad-1/ape-1-indice-lluvia](unidad-1/ape-1-indice-lluvia) |
| 1 | 2 | Comparación de modelos determinísticos, estocásticos, discretos y continuos (crecimiento poblacional) | [unidad-1/ape-2-comparacion-modelos](unidad-1/ape-2-comparacion-modelos) |
| 1 | 3 (grupal) | Simulación de un sistema de líneas de espera M/M/1 mediante SimPy (caja rápida de supermercado) | [unidad-1/ape-3-mm1](unidad-1/ape-3-mm1) |
| 1 | 4 | Análisis comparativo de herramientas de simulación mediante un modelo común (SIR en Python/SimPy y NetLogo) | [unidad-1/ape-4-sir-herramientas](unidad-1/ape-4-sir-herramientas) |
| 2 | 5 | Implementación y análisis del Generador Congruencial Lineal en Python y Java | [unidad-2/ape-5-generador-congruencial-lineal](unidad-2/ape-5-generador-congruencial-lineal) |
| 2 | 6 | Validación estadística de números pseudoaleatorios mediante Chi-cuadrado y Kolmogorov-Smirnov | [unidad-2/ape-6-validacion-chi-cuadrado-ks](unidad-2/ape-6-validacion-chi-cuadrado-ks) |
| 2 | 7 | Estimación de resultados mediante el método de Monte Carlo | [unidad-2/ape-7-monte-carlo](unidad-2/ape-7-monte-carlo) |
| 2 | 8 | Generación de variables aleatorias mediante el método de Transformada Inversa | [unidad-2/ape-8-transformada-inversa](unidad-2/ape-8-transformada-inversa) |
| 2 | 9 | Generación de variables aleatorias mediante el método de aceptación-rechazo de Von Neumann | [unidad-2/ape-9-aceptacion-rechazo-von-neumann](unidad-2/ape-9-aceptacion-rechazo-von-neumann) |
| 2 | 10 | Análisis y generación computacional de distribuciones de probabilidad | [unidad-2/ape-10-distribuciones-probabilidad](unidad-2/ape-10-distribuciones-probabilidad) |

## Actividades autónomas

| Unidad | AA | Tema | Carpeta |
| --- | --- | --- | --- |
| 1 | 1 | Ensayo IEEE: simulación determinística vs. estocástica, impacto en la interpretación y la incertidumbre (tema 18) | [unidad-1/aa-1-deterministica-vs-estocastica](unidad-1/aa-1-deterministica-vs-estocastica) |

Cada AA contiene `README.md`, `documento/` (ensayo en PDF), `referencias.bib`, `guia/` y, si el ensayo tiene un ejemplo propio, `codigo/` con los scripts que generan sus tablas y figuras.

Las APE grupales se desarrollan en el repositorio del grupo y se copian aquí con la misma estructura (`README.md`, `documento/`, `referencias.bib` y `codigo/`).

## Proyecto

| Entrega | Tema | Carpeta |
| --- | --- | --- |
| Avance (grupal) | Identificación del cuello de botella en una línea de fabricación de sillas de madera mediante simulación de eventos discretos | [proyecto-linea-produccion/avance](proyecto-linea-produccion/avance) |

El avance contiene el documento (PDF y editable) en `documento/` y su bibliografía en `referencias.bib`. El código del proyecto se desarrolla en el repositorio del grupo: <https://github.com/AlejandroTatum/simulacion-linea-produccion>.

## Contenido de cada APE

Cada práctica está en `unidad-<n>/ape-<m>-<tema>/` y contiene:

| Elemento | Descripción |
| --- | --- |
| `README.md` | Proceso seguido con IA para llegar al código: iteraciones, correcciones y resultados. |
| `documento/` | Informe entregado (PDF) y su archivo editable. |
| `referencias.bib` | Bibliografía del informe en formato BibTeX. |
| `codigo/` | Implementación en Python organizada en MVC, con su `requirements.txt` y pruebas. |

El código de cada APE sigue la arquitectura MVC, con una carpeta por capa:

| Carpeta / módulo | Responsabilidad |
| --- | --- |
| `model/` | Parámetros, reglas del sistema, simulación y análisis (sin imprimir ni graficar). |
| `view/` | Presentación: tablas en consola y figuras. |
| `controller/` | Coordina el modelo y las vistas. |
| `__main__.py` | Punto de entrada delgado que llama al controlador. |

## Cómo ejecutar una APE

Requisitos: Python 3.10 o superior.

```bash
cd unidad-<n>/ape-<m>-<tema>/codigo
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python -m simulacion_ape         # ejecuta la simulación
pytest                           # ejecuta las pruebas
```
