# AA 2 — Aplicación de la esperanza matemática y la varianza en sistemas simulados

| | |
| --- | --- |
| **Asignatura** | Simulación — Universidad Nacional de Loja |
| **Docente** | Ing. José Guamán |
| **Unidad** | U2: Generación de números pseudoaleatorios y generación de variables aleatorias |
| **Actividad** | AA 2 — Ensayo IEEE y defensa en video |
| **Modalidad** | Grupal (ensayo) e individual (video) |
| **Autores del ensayo** | Miguel Armas, Juan Calopino, Katheryn Contento, Emilio Galvez, Alejandro Padilla, Cael Soto |
| **Video de defensa** | [Ensayo U2 — Alejandro Padilla](https://youtu.be/G_2l9rK2FmI) |
| **Ensayo** | [PDF](documento/Ensayo-AA2-Esperanza-Varianza.pdf) y [editable](documento/Ensayo-AA2-Esperanza-Varianza.docx) |
| **Presentación** | [presentacion/index.pdf](presentacion/index.pdf) (versión interactiva: `presentacion/index.html`) |
| **Bibliografía** | [referencias.bib](referencias.bib) |
| **Guía** | [guia/guia-aa.txt](guia/guia-aa.txt) |

## Objetivo

Mostrar cómo la esperanza matemática y la varianza describen, estiman y comparan las salidas de un sistema simulado,
con la revisión de siete papers y un experimento de Monte Carlo propio.

## Código

`codigo/experimento.py` simula dos procesos de servicio con la misma media (10 min) y distinta dispersión:
A ~ U(8, 12) y B ~ U(2, 18), con 10 000 réplicas y semillas fijas. Genera las dos figuras del ensayo y `resultados.json`.

```bash
cd unidad-2/aa-2-esperanza-varianza/codigo
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python experimento.py figuras resultados.json
```

## Resultados

| Medida | A | B |
| --- | --- | --- |
| Media (min) | 9,9859 | 9,9496 |
| Varianza muestral (min²) | 1,3340 | 21,0690 |
| Réplicas que superan 14 min | 0 % | 24,23 % |

Los dos procesos tienen casi el mismo promedio, pero solo B supera el límite de 14 minutos: la media sola no alcanza para
compararlos. Con números aleatorios comunes, la varianza de la diferencia entre A y B baja de 22,2069 a 12,0064 (−45,9 %).

La declaración de uso de IA está al final del ensayo.
