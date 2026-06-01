# INFORME DE TRABAJO FINAL

## DATOS DEL ESTUDIANTE

Apellidos y Nombres: [Completar]

ID: [Completar]

Dirección Zonal/CFP: [Completar]

Carrera: [Completar]

Semestre: [Completar]

Curso / Mód. Formativo: [Completar]

Tema de Trabajo Final: Desarrollo de un sistema web con inteligencia artificial para la identificación de minerales mediante imágenes: MineralDex IA.

---

## 1. INFORMACIÓN

### Identifica la problemática del caso práctico propuesto

En el proceso de reconocimiento de minerales, los estudiantes y usuarios pueden tener dificultades para identificar correctamente una muestra solo mediante observación visual. La identificación manual requiere conocimientos sobre color, brillo, dureza, raya, fórmula química, sistema cristalino y otros criterios técnicos. Además, cuando no se cuenta con un especialista, una guía física o instrumentos de laboratorio, el proceso puede ser lento y propenso a errores.

La problemática principal es la falta de una herramienta digital que permita apoyar la identificación preliminar de minerales a partir de una imagen, mostrando una predicción, nivel de confianza y ficha técnica del mineral reconocido. Esta necesidad es importante en contextos educativos y técnicos, porque permite reforzar el aprendizaje, consultar información mineralógica y diferenciar imágenes válidas de imágenes que no corresponden a minerales.

### Identifica propuesta de solución y evidencias

Se propone desarrollar MineralDex IA, un sistema web que permite subir una imagen o usar la cámara del dispositivo para analizar una muestra mineral mediante un modelo de inteligencia artificial. El sistema utiliza un backend con FastAPI y TensorFlow, donde se carga un modelo MobileNetV2 entrenado con 1951 imágenes distribuidas en 8 clases: biotita, bornita, crisocola, malaquita, moscovita, pirita, cuarzo y una clase no_mineral para rechazar imágenes no válidas.

Como evidencia del sistema se cuenta con:

- Interfaz web desarrollada en Angular para escanear minerales.
- Módulo de carga de imagen y captura por cámara.
- Backend FastAPI con endpoint de predicción `/api/predict`.
- Modelo entrenado con arquitectura MobileNetV2.
- Fichas técnicas almacenadas en `minerals.json`.
- Métricas del modelo: 89.49% de exactitud, 15 épocas de entrenamiento y tamaño de entrada 224x224.
- Historial local de predicciones realizadas.

### Respuestas a preguntas guía

Pregunta 01: ¿Cuál es el problema que se busca solucionar?

Se busca solucionar la dificultad para identificar minerales de manera rápida y ordenada cuando el usuario solo cuenta con una imagen. La herramienta apoya el reconocimiento preliminar y entrega información técnica para reforzar el aprendizaje.

Pregunta 02: ¿Qué tecnología se utiliza para resolver el problema?

Se utiliza una aplicación web en Angular para la interfaz de usuario, un backend con FastAPI para procesar solicitudes y un modelo de inteligencia artificial con TensorFlow y arquitectura MobileNetV2 para clasificar imágenes.

Pregunta 03: ¿Cómo funciona el sistema propuesto?

El usuario carga una imagen o la captura con la cámara. Luego, el frontend envía el archivo al backend. El backend valida que sea una imagen, la convierte a RGB, la redimensiona a 224x224 píxeles y la entrega al modelo. El modelo predice la clase con mayor probabilidad y el sistema devuelve el mineral identificado, su confianza y su ficha técnica.

Pregunta 04: ¿Qué beneficios ofrece la propuesta?

La propuesta permite realizar una identificación preliminar rápida, muestra información técnica del mineral, reduce errores básicos de clasificación visual, permite descartar imágenes no válidas y organiza el aprendizaje mediante fichas e historial de consultas.

Pregunta 05: ¿Qué limitaciones tiene el sistema?

El sistema depende de la calidad de la imagen, iluminación, enfoque y similitud visual entre minerales. La predicción no reemplaza una validación de laboratorio ni pruebas físicas como dureza, raya, densidad o composición química. Por ello, se usa un umbral mínimo de confianza del 75% y una clase no_mineral para evitar resultados inseguros.

---

## 2. PLANIFICACIÓN DEL TRABAJO

### Cronograma de actividades

| N° | Actividades | Cronograma |
|---|---|---|
| 1 | Análisis de la problemática y definición del alcance del sistema | Semana 1 |
| 2 | Recolección y organización de imágenes de minerales | Semana 1 |
| 3 | Preparación de etiquetas y clases del modelo | Semana 2 |
| 4 | Entrenamiento del modelo MobileNetV2 | Semana 2 |
| 5 | Desarrollo del backend con FastAPI y TensorFlow | Semana 3 |
| 6 | Desarrollo del frontend con Angular y Angular Material | Semana 3 |
| 7 | Integración del frontend con el backend | Semana 4 |
| 8 | Pruebas de predicción, validación de imágenes y revisión de errores | Semana 4 |
| 9 | Elaboración de documentación e informe final | Semana 5 |

### Lista de recursos necesarios

#### MÁQUINAS Y EQUIPOS

| Descripción | Cantidad |
|---|---:|
| Computadora o laptop para desarrollo | 1 |
| Cámara web o cámara de celular para capturar minerales | 1 |
| Servidor local para ejecutar frontend y backend | 1 |

#### HERRAMIENTAS E INSTRUMENTOS

| Descripción | Cantidad |
|---|---:|
| Visual Studio Code o editor de código | 1 |
| Node.js y npm | 1 |
| Angular CLI | 1 |
| Python | 1 |
| FastAPI | 1 |
| TensorFlow | 1 |
| Navegador web Chrome, Edge o Firefox | 1 |
| Git o sistema de control de versiones | 1 |

#### MATERIALES E INSUMOS

| Descripción | Cantidad |
|---|---:|
| Dataset de imágenes de minerales | 1951 imágenes |
| Modelo entrenado `modelo_minerales_v2_8_clases.keras` | 1 |
| Archivo de etiquetas `labels.txt` | 1 |
| Archivo de métricas `metrics.json` | 1 |
| Fichas técnicas de minerales `minerals.json` | 1 |

---

## 3. DECIDIR PROPUESTA

### Describe la propuesta determinada para la solución del caso práctico

La propuesta elegida es implementar un sistema web llamado MineralDex IA. Este sistema permite reconocer minerales mediante imágenes usando inteligencia artificial. La solución está compuesta por un frontend desarrollado en Angular y un backend desarrollado en FastAPI.

El frontend ofrece una interfaz donde el usuario puede subir una imagen o encender la cámara para capturar una muestra. Luego, el sistema muestra el resultado de la predicción, la confianza del modelo y una ficha técnica del mineral identificado.

El backend recibe la imagen, la valida, la preprocesa y la envía al modelo MobileNetV2 entrenado con TensorFlow. Si la confianza es menor al 75% o si el modelo detecta la clase no_mineral, el sistema informa que la imagen no corresponde a un mineral válido o que no alcanza seguridad suficiente.

### PROPUESTA DE SOLUCIÓN

MineralDex IA será una herramienta de apoyo educativo y técnico para la identificación preliminar de minerales. Sus módulos principales son:

- Panel principal con estadísticas de minerales, modelo e historial reciente.
- Escáner de minerales con carga de imagen y captura por cámara.
- Fichas técnicas de minerales con fórmula, grupo, sistema cristalino, dureza, brillo, color, raya, densidad e importancia minera.
- Módulo de información del modelo con arquitectura, versión, clases, exactitud y cantidad de imágenes.
- Historial de análisis realizados.

La solución se considera viable porque utiliza tecnologías disponibles, gratuitas y conocidas: Angular, FastAPI, TensorFlow, Python y Node.js.

---

## 4. EJECUTAR

### OPERACIONES / PASOS / SUBPASOS

| Operaciones / pasos / subpasos | Normas técnicas - estándares / seguridad / medio ambiente |
|---|---|
| 1. Analizar el problema de identificación de minerales y definir el alcance del sistema. | Aplicar orden en el análisis de requerimientos y documentar claramente el objetivo del proyecto. |
| 2. Definir las clases del modelo: biotita, bornita, crisocola, malaquita, moscovita, pirita, cuarzo y no_mineral. | Mantener consistencia entre las etiquetas del dataset y el archivo `labels.txt`. |
| 3. Preparar el dataset con 1951 imágenes y organizarlo por clases. | Usar imágenes permitidas para fines educativos y evitar archivos dañados o no relacionados. |
| 4. Entrenar el modelo con MobileNetV2, tamaño de entrada 224x224 y 15 épocas. | Registrar métricas para evaluar rendimiento y no usar el modelo sin validación previa. |
| 5. Implementar backend con FastAPI, TensorFlow, NumPy y PIL. | Validar que el archivo recibido sea imagen antes de procesarlo. |
| 6. Crear endpoint `/api/predict` para recibir imágenes y devolver predicción. | Controlar errores HTTP y evitar que archivos inválidos sean procesados. |
| 7. Crear endpoints `/api/minerals` y `/api/model-info` para consultar fichas y métricas. | Mantener datos estructurados en JSON para facilitar mantenimiento. |
| 8. Implementar frontend en Angular con servicios para predicción, minerales, modelo e historial. | Separar responsabilidades entre componentes, servicios y modelos. |
| 9. Implementar carga de imagen y captura por cámara en el escáner. | Solicitar permiso de cámara al navegador y apagar el flujo cuando ya no se use. |
| 10. Mostrar resultado con confianza y ficha técnica del mineral. | Informar al usuario cuando la predicción sea insegura o no válida. |
| 11. Guardar historial local de predicciones. | No almacenar información sensible innecesaria. |
| 12. Realizar pruebas con imágenes claras y con imágenes no minerales. | Validar el umbral mínimo de confianza del 75%. |

### DIBUJO / ESQUEMA / DIAGRAMA DE PROPUESTA

Tema: Desarrollo de MineralDex IA para identificación de minerales por imagen.

Apellidos y nombres: [Completar]

Escala: Diagrama lógico del sistema.

```text
Usuario
  |
  | Sube imagen o usa cámara
  v
Frontend Angular
  |
  | Envía archivo por HTTP POST
  v
Backend FastAPI
  |
  | Valida imagen
  | Convierte a RGB
  | Redimensiona a 224x224
  v
Modelo TensorFlow MobileNetV2
  |
  | Predice clase y confianza
  v
Respuesta JSON
  |
  | Mineral, confianza y ficha técnica
  v
Interfaz MineralDex IA
```

---

## 5. CONTROLAR

### Verificar el cumplimiento de los procesos desarrollados en la propuesta de solución del caso práctico

| Evidencias | Cumple | No cumple |
|---|:---:|:---:|
| ¿Se identificó claramente la problemática del caso práctico? | X | |
| ¿Se desarrolló las condiciones de los requerimientos solicitados? | X | |
| ¿Se formularon respuestas claras y fundamentadas a todas las preguntas guía? | X | |
| ¿Se elaboró un cronograma claro de actividades a ejecutar? | X | |
| ¿Se identificaron y listaron los recursos necesarios para ejecutar la propuesta? | X | |
| ¿Se ejecutó la propuesta de acuerdo con la planificación y cronograma establecidos? | X | |
| ¿Se describieron todas las operaciones y pasos seguidos para garantizar la correcta ejecución? | X | |
| ¿Se consideran las normativas técnicas, de seguridad y medio ambiente en la propuesta de solución? | X | |
| ¿La propuesta es pertinente con los requerimientos solicitados? | X | |
| ¿Se evaluó la viabilidad de la propuesta para un contexto real? | X | |

---

## 6. VALORAR

### Califica el impacto que representa la propuesta de solución ante la situación planteada en el caso práctico

| Criterio de evaluación | Descripción del criterio | Puntuación máxima | Puntaje calificado por el estudiante |
|---|---|---:|---:|
| Identificación del problema | Claridad en la identificación del problema planteado. | 3 | 3 |
| Relevancia de la propuesta de solución | La propuesta responde adecuadamente al problema planteado y es relevante para el contexto del caso práctico. | 8 | 8 |
| Viabilidad técnica | La solución es técnicamente factible, tomando en cuenta los recursos y conocimientos disponibles. | 6 | 6 |
| Cumplimiento de normas | La solución cumple con normas técnicas de seguridad, higiene y medio ambiente. | 3 | 3 |
| PUNTAJE TOTAL |  | 20 | 20 |

---

## CONCLUSIONES

MineralDex IA permite apoyar la identificación preliminar de minerales mediante una aplicación web conectada a un modelo de inteligencia artificial. La solución integra Angular, FastAPI y TensorFlow para procesar imágenes, devolver una predicción y mostrar fichas técnicas mineralógicas. El sistema no reemplaza pruebas físicas o de laboratorio, pero es útil como herramienta educativa y de consulta rápida.

## RECOMENDACIONES

- Usar imágenes claras, enfocadas y con buena iluminación para mejorar la predicción.
- Validar los resultados con pruebas físicas como dureza, raya, densidad y observación del brillo.
- Ampliar el dataset con más minerales y más imágenes por clase para mejorar el rendimiento del modelo.
- Agregar futuras funciones como exportación de resultados, autenticación de usuarios y registro persistente en base de datos.
