# Simulación — Universidad Nacional de Loja

| | |
| --- | --- |
| **Asignatura** | Simulación |
| **Docente** | Ing. José Guamán |
| **Estudiante** | Alejandro Padilla |

Este repositorio es el **e-portafolio** de la asignatura: reúne las prácticas (APE), las actividades autónomas (AA),
las exposiciones y el proyecto, organizados por unidad. Todas las APE están completas, con su informe en PDF y código
que se ejecuta siguiendo la sección [Cómo ejecutar una APE](#cómo-ejecutar-una-ape).

## Estructura del repositorio

```text
simulacion/
├── README.md                      # este índice (e-portafolio)
├── unidad-1/                      # APE 1–4, AA 1 y exposición de la semana 2
├── unidad-2/                      # APE 5–10, AA 2 y exposiciones de la unidad 2
└── proyecto-linea-produccion/     # proyecto grupal: avance y entrega final
```

Cada unidad tiene su propio `README.md` con la lista de sus prácticas.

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

### Cómo se ejecuta cada APE

| APE | Comando (desde `codigo/`) | Pruebas | Java |
| --- | --- | --- | --- |
| 1 | `python -m simulacion_ape` | `pytest` (7) | — |
| 2 | `python -m simulacion_ape` | `pytest` (13) | — |
| 3 | `python -m simulacion_ape` | `pytest` (26, tarda ~30 s) | — |
| 4 | `python -m simulacion_ape` | `pytest` (9) | — |
| 5 | `python -m simulacion_ape` | `pytest` (9) | `java/Lcg.java` |
| 6 | `python -m simulacion_ape` | `pytest` (26) | `java/ape6/` |
| 7 | `python -m simulacion_ape` | `pytest` (18) | `java/ape7/` |
| 8 | `python -m simulacion_ape` | `pytest` (21) | `java/ape8/` |
| 9 | `python -m simulacion_ape` | `pytest` (23) | `java/ape9/` |
| 10 | `python python/main.py` | — | — |

Cada ejecución imprime las tablas en consola y guarda las figuras y los CSV dentro de `codigo/` (`figuras/` y
`resultados/`; en la APE 10, `graficas/`). El detalle de cada práctica está en su propio `README.md`.

## Actividades autónomas

| Unidad | AA | Tema | Carpeta |
| --- | --- | --- | --- |
| 1 | 1 | Ensayo IEEE: simulación determinística vs. estocástica, impacto en la interpretación y la incertidumbre (tema 18) | [unidad-1/aa-1-deterministica-vs-estocastica](unidad-1/aa-1-deterministica-vs-estocastica) |
| 2 | 2 (grupal) | Ensayo IEEE: aplicación de la esperanza matemática y la varianza en sistemas simulados ([video de defensa](https://youtu.be/G_2l9rK2FmI)) | [unidad-2/aa-2-esperanza-varianza](unidad-2/aa-2-esperanza-varianza) |

Cada AA contiene `README.md`, `documento/` (ensayo en PDF), `referencias.bib`, `guia/` y, si el ensayo tiene un ejemplo propio, `codigo/` con los scripts que generan sus tablas y figuras.

Las APE grupales se desarrollan en el repositorio del grupo y se copian aquí con la misma estructura (`README.md`, `documento/`, `referencias.bib` y `codigo/`).

## Proyecto

| Entrega | Tema | Carpeta |
| --- | --- | --- |
| Avance (grupal) | Identificación del cuello de botella en una línea de fabricación de sillas de madera mediante simulación de eventos discretos | [proyecto-linea-produccion/avance](proyecto-linea-produccion/avance) |
| Final (grupal) | Informe IEEE, diapositivas y declaratoria de uso de IA | [proyecto-linea-produccion/final](proyecto-linea-produccion/final) |

El avance contiene el documento (PDF y editable) en `documento/` y su bibliografía en `referencias.bib`. La entrega final tiene el informe en `informe/`, la presentación en `diapositivas/` y la declaratoria en `declaratoria-ia/`. El código del proyecto se desarrolla en el repositorio del grupo: <https://github.com/AlejandroTatum/simulacion-linea-produccion>.

## Exposiciones

| Unidad | Tema | Carpeta |
| --- | --- | --- |
| 1 | Tipos de simulación (semana 2) | [unidad-1/exposicion-semana-2-tipos-de-simulacion](unidad-1/exposicion-semana-2-tipos-de-simulacion) |
| 2 | Métodos para generar variables aleatorias: aceptación-rechazo de Von Neumann | [unidad-2/exposicion-variables-aleatorias-von-neumann](unidad-2/exposicion-variables-aleatorias-von-neumann) |
| 2 | Proyecto U2: solvencia y ruina en seguros de automóviles | [unidad-2/exposicion-proyecto-u2-solvencia-ruina](unidad-2/exposicion-proyecto-u2-solvencia-ruina) |

Cada exposición se abre con su `index.html` (u otro `.html` indicado en su README) en el navegador y trae también la versión en PDF.

## Contenido de cada APE

Cada práctica está en `unidad-<n>/ape-<m>-<tema>/` y contiene:

| Elemento | Descripción |
| --- | --- |
| `README.md` | Proceso seguido con IA para llegar al código: iteraciones, correcciones y resultados. |
| `documento/` | Informe entregado en PDF (las APE 3 y 4 incluyen también el editable en Word). |
| `referencias.bib` | Bibliografía del informe en formato BibTeX. |
| `codigo/` | Implementación en Python organizada en MVC, con su `requirements.txt` y pruebas en `tests/` (la APE 10 no tiene pruebas). |
| `guia/` | Guía de la práctica (APE 4 a 10). |

El código de cada APE sigue la arquitectura MVC, con una carpeta por capa:

| Carpeta / módulo | Responsabilidad |
| --- | --- |
| `model/` | Parámetros, reglas del sistema, simulación y análisis (sin imprimir ni graficar). |
| `view/` | Presentación: tablas en consola y figuras. |
| `controller/` | Coordina el modelo y las vistas. |
| `__main__.py` | Punto de entrada delgado que llama al controlador. |

La APE 10 usa las mismas capas con nombres en español (`modelo/`, `vista/` y `controlador/`) y su punto de entrada es
`python/main.py`.

## Cómo ejecutar una APE

Requisitos:

- Python 3.10 o superior.
- JDK 17 o superior (`javac` y `java` en el `PATH`) para las APE 5 a 9, que comparan la versión en Python con la
  versión en Java. En las APE 5, 6 y 7 el propio programa Python compila y ejecuta la versión Java;
  en las APE 8 y 9 la versión Java se corre aparte con los comandos de abajo.

```bash
cd unidad-<n>/ape-<m>-<tema>/codigo
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python -m simulacion_ape         # ejecuta la simulación (APE 10: python python/main.py)
pytest                           # ejecuta las pruebas (APE 1 a 9)
```

Para correr solo la versión Java de la APE 8 o la 9 (ejemplo con la 8):

```bash
cd unidad-2/ape-8-transformada-inversa/codigo/java
javac -d out $(find . -name "*.java")
java -cp out ape8.Main
```

En las APE 5, 6 y 7 la versión Java recibe los parámetros (semilla, tamaño de muestra, etc.) desde el programa Python,
así que basta con `python -m simulacion_ape`.
