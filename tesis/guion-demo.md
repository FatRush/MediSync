# Guion del Video Demo — MediSync

- **Proyecto:** MediSync (Plataforma Web Progresiva y Móvil Multi-Clínica para la Gestión de Citas Médicas)
- **Ubicación en la defensa:** Capítulo VI — Aplicabilidad del Proyecto
- **Duración estimada:** 4 minutos (video pregrabado sin audio, narrado en vivo)
- **Datos utilizados:** Datos ficticios de prueba (clínica, médicos y pacientes simulados)

---

## Acto I: Configuración Operativa y Experiencia del Paciente (0:00 – 2:00)

### Escena 1: Acceso Multi-Clínica y Seguridad por Roles (0:00 – 0:30)
- **En pantalla:** Inicio de sesión en la aplicación web/móvil de MediSync y selección de clínica activa.
- **Narración:** Se demuestra el aislamiento multi-tenant donde cada clínica accede únicamente a su propia información bajo control de roles (Administrador, Médico, Recepción y Paciente).

### Escena 2: Configuración de Médicos, Especialidades y Horarios (0:30 – 1:10)
- **En pantalla:** Panel administrativo creando un bloque de disponibilidad médica y duración estándar de consulta.
- **Narración:** El administrador define los horarios de atención por consultorio para evitar cruces o duplicidades de agenda.

### Escena 3: Reserva de Cita desde la Vista del Paciente (1:10 – 2:00)
- **En pantalla:** Selección de especialidad, médico, fecha y hora disponible desde dispositivo móvil/PWA y confirmación instantánea.
- **Narración:** El paciente reserva su cita en segundos sin llamadas ni espera telefónica, recibiendo su comprobante digital.

---

## Acto II: Gestión en Recepción, Recordatorios y Control en Tiempo Real (2:00 – 4:00)

### Escena 4: Tablero de Recepción y Sincronización en Tiempo Real (2:00 – 2:50)
- **En pantalla:** Vista de agenda del día en recepción mostrando la cita recién creada de forma inmediata en Cloud Firestore.
- **Narración:** Recepción visualiza el estado de cada consulta (Pendiente, Confirmada, En Sala, Atendida) y puede reprogramar sin conflictos de horario.

### Escena 5: Automatización de Recordatorios y Reducción de Ausentismo (2:50 – 3:30)
- **En pantalla:** Disparo de notificación/recordatorio automático previo a la consulta y actualización del estado a *Confirmada*.
- **Narración:** Los recordatorios automatizados atacan directamente la tasa de inasistencia detectada en el estudio de mercado de San Pedro Sula.

### Escena 6: Vista Médica e Indicadores Operativos (3:30 – 4:00)
- **En pantalla:** Panel del médico con su lista de pacientes del día y resumen de ocupación de agenda.
- **Narración:** El médico consulta su agenda actualizada en tiempo real, cerrando el flujo operativo completo de MediSync.
