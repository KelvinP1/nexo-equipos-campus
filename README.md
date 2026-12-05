# Nexo — equipos universitarios

Prototipo académico que adapta el frontend React/Vite del ecommerce Fleure para explorar proyectos universitarios, crear un perfil y preparar solicitudes de participación.

## Ejecutar

Desde `frontend`: `npm ci`, `npm run dev`. Compilar: `npm run build`.

## Alcance real

### Frontend y movimiento

La interfaz conserva la referencia oscura azul/violeta. La portada tiene una introducción breve de GSAP; Lenis suaviza la rueda en escritorio y deja el desplazamiento táctil nativo. La preferencia de movimiento reducido desactiva ambos efectos. Los diálogos pausan Lenis y usan el elemento nativo `dialog` para gestionar el foco y el fondo inerte.

Las tarjetas usan el código actual de SpotlightCard de React Bits, obtenido del registro `https://reactbits.dev/r/SpotlightCard-TS-CSS.json`. Fuente: https://github.com/DavidHDev/react-bits. Se conserva el componente descargado y se adapta su configuración desde ProjectCard.

Los filtros, la vista y el orden quedan en los parámetros del enlace. Se añadieron barras de coincidencia accesibles, habilidades marcadas, acceso directo por teclado a proyectos y una acción para deshacer la retirada de solicitudes.

Comprobación manual: compilación de producción, búsqueda conservada al recargar, orden por horas, solicitud y retirada con opción de deshacer, foco en el diálogo y vista móvil de 390 px. La preferencia de movimiento reducido está cubierta en código; no se realizó una prueba del ajuste del sistema operativo.

- Cuatro proyectos ficticios identificados como ejemplos.
- Búsqueda por texto y filtro por área.
- Perfil local con habilidades, intereses y disponibilidad.
- Coincidencia explicada: 60 puntos por la proporción de habilidades solicitadas que tiene el estudiante, 20 por interés en el área y 20 por disponibilidad suficiente. El porcentaje no predice éxito del equipo.
- Publicación local de proyectos y solicitudes con mensaje; se pueden retirar.
- Persistencia en localStorage. No hay cuentas reales, sincronización entre dispositivos, notificaciones ni recepción de solicitudes por otros usuarios.

El backend Django original permanece como referencia y no está conectado a Nexo. Sus modelos de tienda no se presentan como funcionalidades adaptadas. No desplegar sus configuraciones originales ni su base de datos como servicio público.

## Demostración para Vitrina

1. Crear un perfil con React, interés en Sostenibilidad y 4 horas semanales.
2. Abrir Campus Circular: coincide React (30 puntos), área (20) y tiempo (20): 70%.
3. Guardar una solicitud explicando el aporte y verla en Mis solicitudes.
4. Recargar: la solicitud permanece en este navegador. Retirarla y comprobar que desaparece.
5. Publicar una nueva idea con roles y disponibilidad; verla en Mis proyectos.

No registrar estas pruebas como resultados con estudiantes hasta realizarlas realmente. Los datos de ejemplo no constituyen evidencia de tracción.

## Propuesta y validación pendiente

Hipótesis: estudiantes con ideas de proyectos tienen dificultades para encontrar compañeros con habilidades complementarias y disponibilidad compatible. Debe validarse mediante entrevistas.

Público inicial: estudiantes universitarios que necesitan formar equipos interdisciplinarios para proyectos y portafolios.

Diferencial del prototipo: descubrimiento orientado a habilidades que le faltan al proyecto, con reglas de coincidencia visibles.

Próxima prueba propuesta: cinco estudiantes completan perfil, encuentran un proyecto y preparan una solicitud. Registrar tiempo, bloqueos y si entienden la recomendación. No se han realizado aún estas pruebas.

Pendientes para una plataforma multiusuario: autenticación institucional, modelos y API de perfiles/proyectos/postulaciones, permisos por propietario, aceptación/rechazo de solicitudes, moderación, controles de privacidad y despliegue con base de datos persistente. Hipótesis de sostenibilidad por validar: espacios institucionales para convocatorias; no hay ingresos ni clientes confirmados.

