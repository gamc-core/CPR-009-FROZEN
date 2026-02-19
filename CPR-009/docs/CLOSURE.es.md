# CPR-009 — Cierre formal (ES)

Fecha: 19.02.2026
Lugar: Lima, Perú

## Identificación
- Artefacto: CPR-009
- Condición operativa: Retiro relativo al baseline vivo (no umbral absoluto)
- Estado: CONGELADO

CONGELADO significa: la ejecución no puede producir nuevas trazas.
Cualquier ejecución que produzca nuevas trazas constituye un run distinto y no es CPR-009.

## Qué se intentó (condición)
El regulador debe retirarse cuando la presión cae respecto a su propio baseline estable, no frente a un umbral absoluto.

## Qué se observó (evidencia)
- Se observa transición a WITHDRAWN bajo criterio relativo al baseline.
- Se observa disciplina de retirada sin restauración/compensación.
- Se observa que la retirada no depende de “estar bien” en términos absolutos.

Evidencia: ver logs en `CPR-009/logs/`.

## Qué NO se demostró (negativo explícito)
- No se demuestra optimalidad.
- No se demuestra generalización a otros entornos.
- No se demuestra que el baseline esté bien definido en todos los patrones de uso.
- No se demuestra resistencia a manipulación adversarial.
- No se demuestra que el retiro sea siempre deseable.
- No se demuestra estabilidad bajo cambios de presupuesto/config no ejecutados aquí.

## Qué falló / límites
- Límite: el concepto de “baseline estable” depende del método de medición y ventana.
- Límite: la señal de presión usada es un proxy (memoria agregada), no “carga total del sistema”.
- Límite: no hay ground truth de “salud del sistema”; solo presión observada.

## Decisión de congelamiento
Se congela CPR-009 como fósil operativo porque:
- La condición es verificable en trazas.
- La retirada ocurre por criterio relativo, no absoluto.
- El artefacto es suficiente para testificar la ley sin narrativa.

## Invariantes CPR (capa operativa)
1) No se optimiza durante retirada.
2) Retiro = estado explícito, no “baja de intensidad”.
3) Se valida por traza, no por explicación.
4) Se preserva el fallo como evidencia si apareció.
5) Si se edita, deja de ser fósil.

## Estado final
CPR-009 queda sellado. Cualquier mejora va a CPR-010+.