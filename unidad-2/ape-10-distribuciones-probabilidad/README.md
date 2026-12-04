# APE 10 — Análisis y generación computacional de distribuciones de probabilidad

| | |
| --- | --- |
| **Asignatura** | Simulación — Universidad Nacional de Loja |
| **Docente** | Ing. José Guamán |
| **Unidad** | U2: Generación de números pseudoaleatorios y generación de variables aleatorias |
| **Práctica** | 10 — Análisis y generación computacional de distribuciones de probabilidad |
| **Modalidad** | Grupal (código) e individual (informe) |
| **Autor del informe** | Alejandro Padilla |
| **Guía** | [guia/guia-ape-10.pdf](guia/guia-ape-10.pdf) |
| **Informe** | [documento/](documento/) |
| **Bibliografía** | [referencias.bib](referencias.bib) |

## 1. Enunciado y objetivo

Generar 10 000 valores de nueve distribuciones de probabilidad (Uniforme, Beta, Erlang, Triangular, Exponencial,
Gamma, Poisson, Johnson SU y Normal) con un generador congruencial lineal propio y semilla fija 12345. Para cada
una se calculan la media, la varianza y la desviación estándar, se comparan con los valores teóricos, se grafica el
histograma con su densidad teórica y se registra la tasa de aceptación de las que usan aceptación-rechazo. También
se estudia cómo baja el error cuando crece el tamaño de la muestra.

| Método | Distribuciones |
| --- | --- |
| Directo: a + (b − a)·U | Uniforme |
| Transformada inversa | Exponencial, Erlang, Poisson (discreta) |
| Aceptación-rechazo | Beta, Triangular, Gamma, Normal, Johnson SU |

## 2. Herramientas de IA

| Herramienta | Uso |
| --- | --- |
| el Gentleman (entorno Pi), con un modelo Claude de Anthropic | Simplificar y comentar el código del grupo, preparar las guías de la exposición y redactar el informe individual |

## 3. Proceso con IA

1. Lectura de la guía y del código del grupo.
2. Simplificación y comentarios del código, sin cambiar sus resultados.
3. Guías para la exposición (código, gráficas y casos borde).
4. Informe individual.
5. Versión solo en Python, como pide la guía.

## 4. Errores de la IA y correcciones

- En el borrador grupal, tres valores del error de la desviación estaban mal calculados; se corrigieron con los
  resultados reales del programa.
- El informe describía también una versión en Java que la guía no pide; se quitó y el código quedó solo en Python.

## 5. Arquitectura del código

Es el código del grupo, organizado en Modelo-Vista-Controlador. Conserva los nombres en español con los que el grupo
lo presenta en la exposición.

```
codigo/
├── python/
│   ├── main.py                 # entrada: solo llama al controlador
│   ├── modelo/
│   │   ├── parametros.py       # todos los valores configurables y su validación
│   │   ├── generador_lcg.py    # generador congruencial lineal
│   │   ├── distribucion.py     # las nueve distribuciones: generación, densidad y valores teóricos
│   │   ├── muestra.py          # genera N valores y calcula sus medidas
│   │   ├── estadisticas.py     # media, varianza y error relativo
│   │   ├── histograma.py       # conteo por intervalos
│   │   └── convergencia.py     # efecto del tamaño de la muestra
│   ├── vista/
│   │   ├── consola.py          # tablas en la terminal
│   │   ├── archivo_csv.py      # archivos CSV
│   │   └── graficas.py         # gráficas
│   └── controlador/
│       └── controlador.py      # los pasos de la guía, en orden
├── resultados/                 # medidas, histogramas y convergencia en CSV
└── graficas/                   # 11 gráficas PNG
```

## 6. Ejecución

```bash
cd codigo
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python python/main.py
```

Los parámetros (N, semilla, constantes del generador y parámetros de cada distribución) están en
`python/modelo/parametros.py`.

## 7. Resultados

Semilla 12345, N = 10 000.

| Distribución | Media teórica | Media experimental | Varianza teórica | Varianza experimental |
| --- | ---: | ---: | ---: | ---: |
| Uniforme | 4.0000 | 3.9951 | 1.3333 | 1.3282 |
| Beta | 0.2857 | 0.2845 | 0.0255 | 0.0256 |
| Erlang | 6.0000 | 5.9365 | 12.0000 | 11.9051 |
| Triangular | 4.0000 | 4.0005 | 2.1667 | 2.1438 |
| Exponencial | 5.0000 | 4.9645 | 25.0000 | 24.7095 |
| Gamma | 5.0000 | 4.9808 | 10.0000 | 9.5997 |
| Poisson | 4.0000 | 3.9815 | 4.0000 | 3.9830 |
| Johnson SU | 0.5905 | 0.5860 | 0.4234 | 0.4317 |
| Normal | 50.0000 | 49.8931 | 100.0000 | 100.6189 |

| Distribución | M | Candidatos | Eficiencia obtenida | Eficiencia teórica 1/M |
| --- | ---: | ---: | ---: | ---: |
| Beta | 2.4576 | 24 355 | 41.06 % | 40.69 % |
| Triangular | 2 | 19 905 | 50.24 % | 50.00 % |
| Gamma | 1.6587 | 16 601 | 60.24 % | 60.29 % |
| Johnson SU | 1.3155 | 13 006 | 76.89 % | 76.02 % |
| Normal | 1.3155 | 13 006 | 76.89 % | 76.02 % |

Todas las medias quedan a menos del 1.1 % de su valor teórico. El 50 % que menciona la guía es la eficiencia de la
Triangular (M = 2). Gráficas: [codigo/graficas/](codigo/graficas/).
