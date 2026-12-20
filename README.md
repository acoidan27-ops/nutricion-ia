# Nutrición IA

App: https://acoidan27-ops.github.io/nutricion-ia/

Sistema de trabajo para diseñar, revisar y mantener una alimentación deportiva individualizada, equilibrada y sostenible. El objetivo es favorecer una reducción gradual de grasa corporal, conservar fuerza y masa muscular y minimizar el hambre persistente.

## Método

1. Entrevista inicial: salud, medicación, actividad, entrenamiento, descanso, horarios, preferencias, presupuesto y recursos para cocinar. Confirmar los datos antes de estimar necesidades.
2. Observación: registrar de forma opcional la alimentación habitual durante una semana, apetito, energía y rendimiento, sin generar presión ni conductas obsesivas.
3. Planificación: diseñar un menú flexible, variado y saciante, con alternativas y cantidades verificadas (crudo/cocido). Adaptar a turnos de mañana, tarde y días libres.
4. Nutrición: priorizar alimentos variados, proteína suficiente, fibra, hidratación, grasas saludables y energía adecuada para entrenar. Evitar restricciones extremas y promesas de resultados rápidos.
5. Seguimiento: revisar cada semana hambre, descanso, fuerza, tolerancia digestiva y evolución, sin ajustar por un único dato. Si hay síntomas persistentes, revisar y consultar al profesional.
6. Validación: el dietista-nutricionista titulado debe revisar el plan personalizado inicial y los cambios relevantes, especialmente cuando existen enfermedades o medicamentos.

## Fuentes de referencia

- [AESAN — recomendaciones saludables](https://www.aesan.gob.es/es/nutricion/recomendaciones-dieteticas): alimentación y actividad física.
- [BEDCA](https://www.bedca.net/bdpub/): composición de alimentos habituales en España. Revisar condiciones de uso antes de importar datos.
- [USDA FoodData Central](https://fdc.nal.usda.gov/): composición nutricional de alimentos y metadatos.
- [NICE NG246](https://www.nice.org.uk/guidance/ng246/chapter/Physical-activity-and-diet): evaluación, individualización y seguimiento.
- [ISSN — nutrición y reducción de peso](https://pmc.ncbi.nlm.nih.gov/articles/PMC13665703/): evidencia específica sobre composición corporal y ejercicio.

## La app (`index.html`)

Archivo único, sin dependencias. Secciones:

- **Hoy**: balance del día (objetivo, comido, deporte, restante), macros y calorías de la semana.
- **Comidas**: diario por comidas, con alimentos propios o entrada rápida; copiar comidas del día anterior.
- **Ejercicio**: más de 120 actividades (gimnasio, calle, deportes, agua, clases, baile y día a día) con sus valores MET del *2024 Adult Compendium of Physical Activities*. Gasto = MET × kg × horas; al objetivo se suma solo el gasto extra (MET − 1).
- **Diario**: hambre, energía, sueño, turno, entrenamiento, peso y cintura.
- **Más**: perfil y objetivos (Mifflin-St Jeor, factor de actividad sin deporte, déficit máximo del 20 % y nunca por debajo del metabolismo basal), mis alimentos con fuente, menú semanal y compra, historial, copias y método.

Los datos se guardan en el navegador (`localStorage`, clave `nutricion-ia-v1`). Si la app se abre como artefacto de Claude, también se sincronizan en la cuenta del usuario. No se calculan objetivos para menores de 18 años.

## Privacidad y límites

Este repositorio es público y se reserva para código, plantillas vacías y documentación. Evitar subir analíticas, fotos corporales, historiales médicos, contraseñas y registros personales. El historial Git conserva versiones. Los valores nutricionales deben tener fuente y unidad; no inventar cantidades ni valores ausentes. No sustituye una valoración sanitaria individualizada.


## Guardar en Google Sheets (versión web)

1. Crea un proyecto en https://script.google.com y pega `google-sheets/Codigo.gs`.
2. Cambia `CLAVE` por una clave larga y secreta.
3. Ejecuta `preparar` una vez y acepta los permisos (crea la hoja «Nutrición IA · datos» en tu Drive).
4. Implementar → Nueva implementación → Aplicación web · Ejecutar como: Yo · Acceso: Cualquier usuario.
5. En la app: Más → Historial, copias y Google Sheets → pega la URL y la clave.

La clave solo se guarda en tu navegador, nunca en este repositorio.
