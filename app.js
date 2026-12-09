const IPER_DATA = [{"id": "IPER-01", "area": "Estaciones de desarrollo", "clasificacion": "Biomecánico", "peligro": "Postura sedente prolongada, movimientos repetitivos de digitación y altura inadecuada de pantalla", "efecto": "Trastornos musculoesqueléticos en cuello, columna lumbar, hombros y muñecas (STC)", "nivel_riesgo": "Alto", "controles": "Sillas regulables, bases para portátil, teclados/mouse ergonómicos, pausas activas e higiene postural."}, {"id": "IPER-02", "area": "Estaciones de desarrollo", "clasificacion": "Físico", "peligro": "Exposición prolongada a pantallas (PVD), reflejos de iluminación y deslumbramiento", "efecto": "Síndrome Visual Informático (SVI), fatiga ocular, ardor y cefalea", "nivel_riesgo": "Medio", "controles": "Regla 20-20-20, persianas antirreflejo, iluminación de 300-500 lux y exámenes optométricos."}, {"id": "IPER-03", "area": "Estaciones de desarrollo", "clasificacion": "Psicosocial", "peligro": "Altas demandas cognitivas, plazos ajustados de entrega y cambios de alcance en sprints", "efecto": "Estrés laboral, fatiga mental, alteraciones del sueño y bajo rendimiento", "nivel_riesgo": "Alto", "controles": "Planificación realista de sprints, gestión de carga mental, pausas y desconexión laboral."}, {"id": "IPER-04", "area": "Estaciones de desarrollo", "clasificacion": "Condiciones de seguridad", "peligro": "Cableado suelto en zonas de tránsito y sobrecarga de regletas/multitomas", "efecto": "Caídas al mismo nivel, tropiezos, cortocircuitos o choque eléctrico", "nivel_riesgo": "Medio", "controles": "Canalización de cables, prohibición de conexión en cascada e inspecciones periódicas."}, {"id": "IPER-05", "area": "Sala de servidores y racks", "clasificacion": "Físico", "peligro": "Ruido continuo de ventiladores/climatización y bajas/altas temperaturas en cuarto técnico", "efecto": "Fatiga auditiva, disconfort térmico y choque térmico al entrar o salir", "nivel_riesgo": "Alto", "controles": "Aislamiento acústico, control de temperatura (18 °C), protector auditivo y permanencia limitada."}, {"id": "IPER-06", "area": "Sala de servidores y racks", "clasificacion": "Condiciones de seguridad", "peligro": "Contacto con partes energizadas, tableros eléctricos, baterías UPS o caída de hardware", "efecto": "Descarga eléctrica, quemaduras, arco eléctrico o golpes/contusiones", "nivel_riesgo": "Crítico", "controles": "Procedimiento LOTO, personal autorizado, guantes dieléctricos y orden en racks."}, {"id": "IPER-07", "area": "Sala de servidores y racks", "clasificacion": "Químico", "peligro": "Polvo acumulado en gabinetes y vapores de limpiadores/aerosoles electrónicos", "efecto": "Irritación de vías respiratorias y mucosas oculares durante mantenimiento", "nivel_riesgo": "Medio", "controles": "Ventilación adecuada, limpieza segura, hojas de seguridad y EPP (mascarilla/gafas)."}, {"id": "IPER-08", "area": "Soporte técnico", "clasificacion": "Psicosocial", "peligro": "Atención continua de incidentes, presión por SLA y guardias fuera de jornada", "efecto": "Ansiedad, agotamiento emocional y desgaste profesional (Burnout)", "nivel_riesgo": "Alto", "controles": "Rotación justa de guardias, priorización de tickets y canales de apoyo psicosocial."}, {"id": "IPER-09", "area": "Soporte técnico", "clasificacion": "Biológico", "peligro": "Manipulación de equipos y periféricos compartidos o devueltos para diagnóstico", "efecto": "Transmisión de microorganismos por contacto con superficies", "nivel_riesgo": "Bajo", "controles": "Desinfección de periféricos, lavado de manos y prácticas de higiene."}, {"id": "IPER-10", "area": "Teletrabajo", "clasificacion": "Biomecánico", "peligro": "Mobiliario doméstico no ergonómico y jornadas remotas sin pausas", "efecto": "Cervicalgia, lumbalgia y tendinitis en extremidades superiores", "nivel_riesgo": "Alto", "controles": "Verificación del puesto remoto, kit ergonómico y pausas activas guiadas."}, {"id": "IPER-11", "area": "Teletrabajo", "clasificacion": "Psicosocial", "peligro": "Difuminación de límites entre vida laboral y familiar y aislamiento remoto", "efecto": "Estrés crónico, sobrecarga por hiperconectividad y fatiga mental", "nivel_riesgo": "Medio", "controles": "Política de desconexión laboral, comunicación asertiva y seguimiento del CCL/SG-SST."}, {"id": "IPER-12", "area": "Sala de servidores y racks", "clasificacion": "Fenómenos naturales", "peligro": "Sismos o lluvias intensas con filtraciones/humedad en zonas técnicas o accesos", "efecto": "Caída de equipos, daños locativos, cortes de energía o evacuación de emergencia", "nivel_riesgo": "Medio", "controles": "Anclaje de equipos, plan de emergencias, brigada y simulacros periódicos."}];

const ROUTINES = {
  manos: {
    title: "Rutina de Manos y Muñecas (Programación y QA)",
    duration: "3 minutos",
    steps: [
      { title: "1. Extensión de dedos (30 s)", desc: "Abre las manos extendiendo los dedos al máximo y mantén 5 segundos. Repite 6 veces." },
      { title: "2. Rotación suave de muñecas (45 s)", desc: "Haz círculos lentos con ambas muñecas en ambos sentidos sin forzar las articulaciones." },
      { title: "3. Estiramiento de antebrazo (60 s)", desc: "Extiende un brazo al frente con la palma hacia arriba y tira suavemente de los dedos hacia abajo." },
      { title: "4. Sacudida y relajación (45 s)", desc: "Deja caer los brazos a los lados y sacude suavemente las manos para liberar tensión." }
    ]
  },
  tronco: {
    title: "Rutina de Tronco, Cuello y Columna",
    duration: "4 minutos",
    steps: [
      { title: "1. Retracción cervical suave (45 s)", desc: "Sentado con espalda erguida, lleva ligeramente el mentón hacia atrás sin inclinar la cabeza." },
      { title: "2. Rotación de hombros (60 s)", desc: "Eleva los hombros hacia las orejas y llévalos atrás y abajo en movimientos circulares amplios." },
      { title: "3. Torsión sedente de tronco (60 s)", desc: "Gira suavemente el torso hacia un lado apoyando la mano en el respaldo y cambia al otro lado." },
      { title: "4. Extensión torácica de pie (75 s)", desc: "Ponte de pie, entrelaza las manos tras la nuca y abre el pecho con respiración profunda." }
    ]
  },
  vista: {
    title: "Rutina de Descanso Visual y Ergonomía Ocular",
    duration: "3 minutos",
    steps: [
      { title: "1. Parpadeo consciente (45 s)", desc: "Parpadea de forma lenta y completa 15 veces para rehidratar la superficie ocular." },
      { title: "2. Enfoque lejano 20-20-20 (60 s)", desc: "Mira un objeto a unos 6 metros (20 pies) durante 20 segundos y repite alternando con cercanía." },
      { title: "3. Palmeo relajante (75 s)", desc: "Frota las palmas hasta entibiarlas y cúbre los ojos cerrados sin presionar los globos oculares." }
    ]
  }
};

const GALLERY_DATA = [{"id": 1, "codigo": "SST-IMG-01", "area": "Estaciones de desarrollo", "clasificacion": "Biomecánico", "titulo": "Portátil directo sobre escritorio sin soporte ni periféricos externos", "antes": "Cuello flexionado y muñecas extendidas al digitar directo en portátil a baja altura.", "despues": "Portátil elevado sobre base regulable con teclado y mouse externos ergonómicos.", "control": "Entrega de kit ergonómico y capacitación en higiene postural."}, {"id": 2, "codigo": "SST-IMG-02", "area": "Estaciones de desarrollo", "clasificacion": "Biomecánico", "titulo": "Silla de oficina sin soporte lumbar ni ajuste de altura", "antes": "Espalda encorvada y pies suspendidos sin apoyo firme en el suelo.", "despues": "Silla ergonómica con apoyo lumbar ajustado y reposapiés antideslizante.", "control": "Inspección ergonómica de puestos y recambio de mobiliario."}, {"id": 3, "codigo": "SST-IMG-03", "area": "Estaciones de desarrollo", "clasificacion": "Físico", "titulo": "Reflejos de luz natural directa y brillo excesivo en monitor", "antes": "Deslumbramiento en pantalla y fatiga ocular al mediodía.", "despues": "Persianas regulables activadas y brillo/contraste calibrados al entorno.", "control": "Medición de iluminación y regla visual 20-20-20."}, {"id": 4, "codigo": "SST-IMG-04", "area": "Estaciones de desarrollo", "clasificacion": "Condiciones de seguridad", "titulo": "Cables de cargadores y monitores sueltos en zona de paso", "antes": "Bucle de cables sobre piso con riesgo de tropiezo y desconexión.", "despues": "Cables agrupados con velcro y fijados bajo el borde del escritorio.", "control": "Orden y aseo diario y ronda de inspección SST."}, {"id": 5, "codigo": "SST-IMG-05", "area": "Estaciones de desarrollo", "clasificacion": "Condiciones de seguridad", "titulo": "Conexión en cascada de multitomas eléctricas en isla de desarrollo", "antes": "Dos regletas conectadas entre sí alimentando portátiles, pantallas y cargadores.", "despues": "Toma regulada directa con protector de sobretensión certificado.", "control": "Política eléctrica segura y verificación periódica de circuitos."}, {"id": 6, "codigo": "SST-IMG-06", "area": "Sala de servidores y racks", "clasificacion": "Condiciones de seguridad", "titulo": "Cableado de alimentación y red cruzando pasillo técnico", "antes": "Cables tendidos en el piso frente al rack principal sin protección.", "despues": "Cableado enrutado en canaleta aérea/lateral y pasillos despejados.", "control": "Protocolo de orden técnico y restricción de acceso."}, {"id": 7, "codigo": "SST-IMG-07", "area": "Sala de servidores y racks", "clasificacion": "Físico", "titulo": "Exposición a ruido continuo (>80 dB) y calor en cuarto de racks", "antes": "Ingreso prolongado sin protección auditiva ni control de estadía.", "despues": "Puerta sellada, señalización de nivel sonoro/térmico y uso de protector auditivo.", "control": "Jerarquía de controles, medición ambiental y tiempos limitados."}, {"id": 8, "codigo": "SST-IMG-08", "area": "Sala de servidores y racks", "clasificacion": "Condiciones de seguridad", "titulo": "Tablero eléctrico y banco UPS sin bloqueo/etiquetado durante mantenimiento", "antes": "Intervención sin tarjeta de advertencia ni candado de bloqueo visible.", "despues": "Procedimiento LOTO aplicado con bloqueo, etiqueta y verificación de tensión.", "control": "Permiso de trabajo eléctrico y capacitación LOTO."}, {"id": 9, "codigo": "SST-IMG-09", "area": "Sala de servidores y racks", "clasificacion": "Químico", "titulo": "Acumulación de polvo y uso de aerosol limpiador sin ventilación", "antes": "Polvo denso en rejillas de servidores y aplicación de limpiador en espacio cerrado.", "despues": "Extracción controlada, limpieza con aspiradora ESD y ventilación adecuada.", "control": "Ficha de datos de seguridad y EPP (mascarilla y gafas)."}, {"id": 10, "codigo": "SST-IMG-10", "area": "Sala de servidores y racks", "clasificacion": "Fenómenos naturales", "titulo": "Racks y equipos de red sin anclaje antisísmico ni respaldo seguro", "antes": "Gabinetes y equipos pesados susceptibles de desplazamiento ante sismo.", "despues": "Racks anclados y asegurados con fijaciones reforzadas y UPS verificada.", "control": "Plan de emergencias y simulacros sísmicos."}, {"id": 11, "codigo": "SST-IMG-11", "area": "Soporte técnico", "clasificacion": "Biomecánico", "titulo": "Postura forzada de cuello al atender llamadas y revisar tickets", "antes": "Sujeción de auricular con el hombro y giro constante del tronco.", "despues": "Diadema con cancelación de ruido y monitores alineados frontalmente.", "control": "Adecuación ergonómica de mesa de ayuda y pausas activas."}, {"id": 12, "codigo": "SST-IMG-12", "area": "Soporte técnico", "clasificacion": "Psicosocial", "titulo": "Saturación de alertas y tickets sin priorización visible", "antes": "Cola desordenada de incidentes urgentes generando estrés y errores.", "despues": "Tablero con priorización por criticidad y turnos escalonados de atención.", "control": "Gestión de carga mental y protocolo de escalamiento."}, {"id": 13, "codigo": "SST-IMG-13", "area": "Soporte técnico", "clasificacion": "Condiciones de seguridad", "titulo": "Piezas, destornilladores y baterías sueltas sobre mesa de diagnóstico", "antes": "Herramientas dispersas cerca del borde con riesgo de caída o cortocircuito.", "despues": "Organizador de herramientas, tapete antiestático y caja para baterías.", "control": "Lista de chequeo de banco de trabajo técnico."}, {"id": 14, "codigo": "SST-IMG-14", "area": "Soporte técnico", "clasificacion": "Biológico", "titulo": "Periféricos compartidos entre técnicos de soporte sin desinfección", "antes": "Teclados y ratones de préstamo usados sin limpieza entre turnos.", "despues": "Punto de desinfección con paños compatibles y rutina de limpieza por turno.", "control": "Protocolo de higiene y bioseguridad en puestos compartidos."}, {"id": 15, "codigo": "SST-IMG-15", "area": "Soporte técnico", "clasificacion": "Químico", "titulo": "Almacenamiento improvisado de limpiadores y alcohol isopropílico", "antes": "Envases sin rótulo claro junto a documentos y equipos energizados.", "despues": "Envases rotulados en estante ventilado y alejados de fuentes de ignición.", "control": "Inventario de productos químicos y capacitación en manejo seguro."}, {"id": 16, "codigo": "SST-IMG-16", "area": "Teletrabajo", "clasificacion": "Biomecánico", "titulo": "Trabajo en sofá o cama durante revisiones de código y reuniones", "antes": "Flexión lumbar pronunciada y apoyo inestable del computador portátil.", "despues": "Puesto fijo en mesa y silla de respaldo firme con soporte para portátil.", "control": "Autoevaluación de puesto remoto y orientación ergonómica."}, {"id": 17, "codigo": "SST-IMG-17", "area": "Teletrabajo", "clasificacion": "Físico", "titulo": "Iluminación ambiental baja en espacio remoto nocturno o nublado", "antes": "Pantalla brillante en habitación oscura generando deslumbramiento y fatiga.", "despues": "Lámpara de escritorio de luz cálida/neutra indirecta y brillo equilibrado.", "control": "Guía de condiciones locativas y visuales para teletrabajadores."}, {"id": 18, "codigo": "SST-IMG-18", "area": "Teletrabajo", "clasificacion": "Psicosocial", "titulo": "Jornada continua sin pausas ni límites de desconexión laboral", "antes": "Mensajes y despliegues fuera de horario sin descanso recuperador.", "despues": "Bloques programados de pausa activa y respeto a la desconexión laboral.", "control": "Política de desconexión y seguimiento de bienestar psicosocial."}, {"id": 19, "codigo": "SST-IMG-19", "area": "Teletrabajo", "clasificacion": "Condiciones de seguridad", "titulo": "Extensiones eléctricas enredadas en el hogar del teletrabajador", "antes": "Multitomas ocultas bajo alfombra o cerca de líquidos domésticos.", "despues": "Toma segura despejada, cableado ordenado y regleta con interruptor.", "control": "Lista de verificación de seguridad eléctrica en casa."}, {"id": 20, "codigo": "SST-IMG-20", "area": "Teletrabajo", "clasificacion": "Fenómenos naturales", "titulo": "Falta de plan ante lluvias intensas o cortes de energía en teletrabajo", "antes": "Pérdida de trabajo no guardado y conexión improvisada durante tormenta.", "despues": "Guardado frecuente en nube/Git, batería de respaldo y protocolo de reporte.", "control": "Plan de contingencia y continuidad operativa remota."}];
const GLOSSARY_DATA = [{"id": 1, "termino": "Peligro", "categoria": "Conceptos fundamentales SST", "definicion": "Fuente, situación o acto con potencial de causar daño en la salud de los trabajadores, en los equipos o en las instalaciones de la organización (Decreto 1072 de 2015).", "ejemplo_real": "En la sala de servidores de AndesCore Soluciones Digitales S.A.S., un cable de alimentación de un rack ubicado sobre el pasillo de tránsito sin canaleta protectora constituye un peligro locativo y eléctrico con potencial de generar caídas o descargas.", "medida_control": "Canalización inmediata del cableado, señalización de piso y auditoría semanal del cuarto técnico."}, {"id": 2, "termino": "Riesgo", "categoria": "Conceptos fundamentales SST", "definicion": "Combinación de la probabilidad de que ocurra una o más exposiciones o eventos peligrosos y la severidad del daño que puede ser causada por estos.", "ejemplo_real": "Un ingeniero de soporte de AndesCore tiene una alta probabilidad de sufrir fatiga visual y cefalea severa al trabajar 9 horas continuas frente a dos monitores con brillo excesivo y reflejos de ventana sin pausas.", "medida_control": "Instalación de persianas antirreflejo, calibración de brillo/contraste y pausas visuales cada 20 minutos."}, {"id": 3, "termino": "ATEL (Accidente de Trabajo y Enfermedad Laboral)", "categoria": "Marco legal y reporte", "definicion": "Sigla que agrupa los sucesos repentinos que sobrevienen por causa o con ocasión del trabajo (Accidente de Trabajo) y las patologías contraídas como resultado de la exposición a factores de riesgo inherentes a la actividad laboral (Enfermedad Laboral, Ley 1562 de 2012).", "ejemplo_real": "Un desarrollador de AndesCore que sufre una descarga eléctrica leve al conectar una regleta defectuosa en su estación de trabajo (AT) o desarrolla epicondilitis crónica tras años de digitación sin apoyo ergonómico (EL).", "medida_control": "Reporte inmediato a la ARL dentro de las 48 horas hábiles (FURAT/FUREL) e investigación por parte del COPASST."}, {"id": 4, "termino": "Acto subestándar (Acto inseguro)", "categoria": "Causalidad de incidentes", "definicion": "Toda acción o práctica incorrecta ejecutada por el trabajador que puede causar un accidente de trabajo o enfermedad laboral al omitir normas o procedimientos seguros.", "ejemplo_real": "Un técnico de infraestructura de AndesCore manipula el interior de una unidad UPS energizada sin desconectarla ni utilizar guantes dieléctricos para ahorrar tiempo durante un mantenimiento nocturno.", "medida_control": "Reinducción en seguridad eléctrica, supervisión de permisos de trabajo y aplicación estricta de protocolos LOTO."}, {"id": 5, "termino": "Condición insegura", "categoria": "Causalidad de incidentes", "definicion": "Todo elemento de los equipos, la materia prima, las herramientas, las máquinas, las instalaciones o el medio ambiente que se convierte en un peligro para las personas, los bienes, la operación y el medio ambiente.", "ejemplo_real": "Una silla ergonómica en el área de QA de AndesCore tiene el pistón neumático dañado y el espaldar flojo, obligando al analista a mantener una postura encorvada durante toda la jornada.", "medida_control": "Retiro inmediato de la silla defectuosa, etiquetado de 'Fuera de servicio' y reemplazo por mobiliario certificado."}, {"id": 6, "termino": "Ergonomía cognitiva", "categoria": "Ergonomía y factor humano", "definicion": "Rama de la ergonomía que estudia los procesos mentales (percepción, memoria, razonamiento y respuesta motora) y cómo afectan las interacciones entre los seres humanos y otros elementos de un sistema, como interfaces de software.", "ejemplo_real": "Los desarrolladores backend de AndesCore presentan errores frecuentes y agotamiento mental al operar un sistema de monitoreo con alertas poco claras, exceso de ventanas simultáneas y notificaciones sonoras constantes.", "medida_control": "Rediseño de tableros de observabilidad con jerarquía visual clara, agrupación de alertas críticas y bloques de trabajo profundo sin interrupciones."}, {"id": 7, "termino": "Síndrome Visual Informático (SVI)", "categoria": "Salud ocupacional en TI", "definicion": "Conjunto de síntomas oculares y visuales (sequedad ocular, ardor, visión borrosa, fatiga visual y cefalea) derivados del uso prolongado de pantallas de visualización de datos (PVD).", "ejemplo_real": "Tras un sprint de cierre de dos semanas con jornadas extendidas frente al IDE de programación, el 45 % del equipo de desarrollo de AndesCore reporta ojos rojos, lagrimeo y dificultad para enfocar de lejos.", "medida_control": "Implementación de la regla 20-20-20, ajuste de distancia pantalla-ojo (50-70 cm) y exámenes optométricos periódicos."}, {"id": 8, "termino": "Síndrome del Túnel Carpiano (STC)", "categoria": "Salud ocupacional en TI", "definicion": "Neuropatía periférica causada por la compresión del nervio mediano a su paso por el túnel carpiano de la muñeca, asociada a movimientos repetitivos y posturas forzadas de extensión o flexión.", "ejemplo_real": "Una desarrolladora frontend de AndesCore que trabaja desde su hogar en teletrabajo apoya directamente las muñecas sobre el borde afilado de un escritorio de vidrio mientras digita código por 8 horas diarias, presentando hormigueo nocturno en los dedos.", "medida_control": "Suministro de teclado ergonómico, reposamuñecas en gel, ajuste de altura de silla-mesa y programa de vigilancia epidemiológica osteomuscular."}, {"id": 9, "termino": "Riesgo psicosocial", "categoria": "Psicosociología laboral", "definicion": "Condiciones presentes en una situación laboral directamente relacionadas con la organización del trabajo, el contenido del puesto y la realización de la tarea, que tienen capacidad para afectar el bienestar o la salud física, psíquica o social del trabajador (Resolución 2764 de 2022).", "ejemplo_real": "El equipo de soporte nivel 2 de AndesCore experimenta ansiedad e insomnio debido a turnos de disponibilidad 24/7 sin rotación equitativa y presión constante por acuerdos de nivel de servicio (SLA) de 15 minutos.", "medida_control": "Aplicación de la Batería de Riesgo Psicosocial, rotación justa de guardias y política de desconexión laboral."}, {"id": 10, "termino": "COPASST (Comité Paritario de Seguridad y Salud en el Trabajo)", "categoria": "Organización y participación SST", "definicion": "Organismo de promoción y vigilancia de las normas y reglamentos de Seguridad y Salud en el Trabajo dentro de la empresa, conformado por igual número de representantes del empleador y de los trabajadores (Resolución 2013 de 1986).", "ejemplo_real": "En AndesCore (48 trabajadores), el COPASST está integrado por 2 representantes principales de la gerencia y 2 elegidos por votación de los empleados, quienes realizan inspecciones mensuales tanto en la oficina como mediante encuestas virtuales a teletrabajadores.", "medida_control": "Reuniones mensuales documentadas en actas, seguimiento a indicadores de accidentalidad y participación en investigaciones de incidentes."}, {"id": 11, "termino": "Comité de Convivencia Laboral (CCL)", "categoria": "Organización y participación SST", "definicion": "Grupo de vigilancia conformado por representantes del empleador y de los trabajadores encargado de prevenir y corregir conductas de acoso laboral y promover un ambiente de trabajo sano y respetuoso (Resolución 652 y 1356 de 2012).", "ejemplo_real": "Un desarrollador junior de AndesCore presenta una queja confidencial ante el CCL por descalificaciones públicas constantes de un líder técnico durante las ceremonias Daily Scrum.", "medida_control": "Activación del protocolo confidencial de escucha, mediación entre las partes y talleres de liderazgo empático y comunicación asertiva."}, {"id": 12, "termino": "Plan de Emergencias y Contingencias", "categoria": "Preparación ante emergencias", "definicion": "Instrumento de planeación que define políticas, organización, recursos y procedimientos operativos normalizados para prevenir y mitigar las consecuencias de eventos naturales, tecnológicos o sociales que puedan afectar a las personas y la infraestructura.", "ejemplo_real": "Ante una alerta sísmica en la sede de AndesCore, la brigada de emergencias guía la evacuación ordenada hacia el punto de encuentro externo mientras el sistema de respaldo eléctrico mantiene el apagado seguro de servidores.", "medida_control": "Realización de simulacros anuales (incluyendo protocolo de reporte para teletrabajadores), señalización fotoluminiscente y botiquines equipados."}, {"id": 13, "termino": "Pausa activa", "categoria": "Promoción y prevención", "definicion": "Breve descanso durante la jornada laboral (5 a 10 minutos cada 2 horas) en el que se realizan ejercicios físicos de estiramiento, movilidad articular, gimnasia ocular y relajación mental para recuperar energía y prevenir trastornos osteomusculares.", "ejemplo_real": "A las 10:00 a. m. y 3:30 p. m., una extensión integrada en el chat corporativo de AndesCore invita a desarrolladores y analistas remotos a realizar estiramientos cervicales, de antebrazos y ejercicios de enfoque visual.", "medida_control": "Registro digital de participación y rotación de líderes de pausas activas por célula ágil."}, {"id": 14, "termino": "Matriz de Peligros (IPER - Identificación de Peligros, Evaluación y Valoración de Riesgos)", "categoria": "Gestión de riesgos SST", "definicion": "Herramienta metodológica sistemática (como la GTC 45 en Colombia) utilizada para identificar los peligros en cada proceso, evaluar el nivel de probabilidad y consecuencia, valorar la aceptabilidad del riesgo y establecer controles.", "ejemplo_real": "El responsable de SST de AndesCore actualiza la matriz IPER al incorporar el proceso de teletrabajo, clasificando el riesgo biomecánico por posturas prolongadas como 'No Aceptable con Control Específico' hasta verificar cada puesto doméstico.", "medida_control": "Revisión anual de la matriz IPER o cada vez que ocurra un accidente grave o cambio tecnológico/locativo."}, {"id": 15, "termino": "Jerarquía de controles", "categoria": "Gestión de riesgos SST", "definicion": "Orden de prioridad establecido para seleccionar medidas de intervención frente a un riesgo: 1) Eliminación, 2) Sustitución, 3) Controles de ingeniería, 4) Controles administrativos/señalización y 5) Equipos de Protección Personal (EPP).", "ejemplo_real": "Para controlar el ruido de 82 dB en la sala de servidores de AndesCore, en lugar de limitarse a entregar tapones auditivos (EPP), se opta por aislar acústicamente el cuarto (control de ingeniería) y restringir el ingreso solo a mantenimiento programado (control administrativo).", "medida_control": "Documentación de cada medida en la matriz IPER priorizando controles en la fuente y el medio."}, {"id": 16, "termino": "Bloqueo y etiquetado (LOTO - Lockout/Tagout)", "categoria": "Seguridad eléctrica e infraestructura", "definicion": "Conjunto de procedimientos de seguridad diseñados para garantizar que los equipos eléctricos o mecánicos estén completamente desenergizados y no puedan ser encendidos accidentalmente mientras se realiza mantenimiento o reparación.", "ejemplo_real": "Antes de reemplazar un banco de baterías en el tablero eléctrico de la sala de racks de AndesCore, el ingeniero de infraestructura baja el breaker principal, coloca un candado personal y fija una tarjeta de advertencia con su nombre y hora de intervención.", "medida_control": "Verificación de ausencia de tensión con multímetro certificado antes de tocar componentes internos."}, {"id": 17, "termino": "Incidente de trabajo", "categoria": "Causalidad de incidentes", "definicion": "Suceso acaecido en el curso del trabajo o en relación con este, que tuvo el potencial de ser un accidente, en el que hubo personas involucradas sin que sufrieran lesiones o se presentaran daños a la propiedad y/o pérdida en los procesos (Resolución 1401 de 2007).", "ejemplo_real": "Un soporte metálico de un monitor secundario se desprende parcialmente en una estación de desarrollo de AndesCore y cae sobre el escritorio sin golpear al programador.", "medida_control": "Reporte en el módulo de incidentes, revisión de todos los brazos articulados de monitores de la oficina y ajuste de tornillería."}, {"id": 18, "termino": "Teletrabajo / Trabajo remoto", "categoria": "Modalidades laborales TI", "definicion": "Forma de organización laboral que consiste en el desempeño de actividades remuneradas utilizando como soporte las Tecnologías de la Información y la Comunicación (TIC) para el contacto entre trabajador y empresa, sin requerir presencia física en un sitio específico (Ley 1221 de 2008 y Ley 2121 de 2021).", "ejemplo_real": "El 40 % de los desarrolladores de AndesCore labora desde sus viviendas, por lo cual la empresa realiza una verificación virtual asistida de condiciones ergonómicas, iluminación y seguridad eléctrica en sus puestos remotos.", "medida_control": "Entrega de kit ergonómico (base para portátil, teclado y mouse externos) y guía de autocuidado en casa."}, {"id": 19, "termino": "Desconexión laboral", "categoria": "Psicosociología laboral", "definicion": "Derecho de todos los trabajadores a no tener contacto, por cualquier medio o herramienta tecnológica, con cuestiones relacionadas con su ámbito o actividad laboral en horarios por fuera de la jornada ordinaria o convenida (Ley 2191 de 2022).", "ejemplo_real": "AndesCore configura políticas en sus herramientas de mensajería y repositorios Git para evitar el envío de mensajes no urgentes después de las 6:00 p. m. y durante fines de semana, respetando el descanso de los desarrolladores.", "medida_control": "Publicación de la Política de Desconexión Laboral y canales exclusivos únicamente para incidentes críticos de producción."}, {"id": 20, "termino": "Higiene postural", "categoria": "Ergonomía y factor humano", "definicion": "Conjunto de normas, consejos y actitudes posturales, tanto estáticas como dinámicas, encaminadas a mantener una alineación correcta de la columna vertebral y evitar lesiones osteomusculares.", "ejemplo_real": "Durante las sesiones de revisión de código en AndesCore, se observa que varios programadores adelantan el cuello hacia la pantalla ('postura de tortuga') por tener el monitor demasiado bajo.", "medida_control": "Elevación del borde superior del monitor a la altura de los ojos, apoyo lumbar completo y pies firmes sobre el piso o reposapiés."}, {"id": 21, "termino": "Carga mental de trabajo", "categoria": "Psicosociología laboral", "definicion": "Conjunto de requerimientos psicofísicos a los que se ve sometido el trabajador a lo largo de su jornada laboral, derivados de la cantidad de información que debe procesar, la complejidad de las decisiones y la presión temporal.", "ejemplo_real": "Un arquitecto de software de AndesCore debe depurar simultáneamente una caída en producción, responder consultas de tres desarrolladores y estimar un nuevo módulo en menos de dos horas.", "medida_control": "Asignación de roles de guardia dedicados ('bombero del sprint') para proteger la concentración del resto del equipo."}, {"id": 22, "termino": "Síndrome de Burnout (Desgaste profesional)", "categoria": "Salud ocupacional en TI", "definicion": "Trastorno derivado del estrés laboral crónico no gestionado exitosamente, caracterizado por agotamiento emocional extremo, despersonalización o cinismo frente al trabajo y disminución de la eficacia profesional (CIE-11).", "ejemplo_real": "Tras tres meses consecutivos de horas extras para lanzar una plataforma financiera, un líder técnico de AndesCore presenta irritabilidad, apatía, errores recurrentes en código y ausentismo frecuente.", "medida_control": "Redistribución de cargas en el backlog, acompañamiento psicológico con la ARL y compensación efectiva de tiempo libre."}, {"id": 23, "termino": "EPP (Elementos de Protección Personal)", "categoria": "Seguridad eléctrica e infraestructura", "definicion": "Todo equipo, aparato o dispositivo especialmente proyectado y fabricado para preservar el cuerpo humano, en todo o en parte, de riesgos específicos de accidentes del trabajo o enfermedades profesionales.", "ejemplo_real": "Cuando el personal de infraestructura de AndesCore realiza limpieza interna de servidores con aire comprimido o manipulación de tableros eléctricos, utiliza gafas de seguridad, mascarilla contra material particulado y guantes dieléctricos.", "medida_control": "Matriz de EPP por cargo, entrega con firma de recibido e inspección periódica de estado y certificación."}, {"id": 24, "termino": "Inspección de seguridad", "categoria": "Gestión de riesgos SST", "definicion": "Técnica analítica preventiva que consiste en la observación directa y sistemática de instalaciones, equipos, procesos y prácticas laborales para identificar condiciones y actos inseguros antes de que ocurran accidentes.", "ejemplo_real": "El coordinador SST y un miembro del COPASST recorren mensualmente las estaciones de desarrollo y el cuarto de racks de AndesCore verificando extintores, temperatura ambiental, estado de tomas eléctricas y orden y aseo.", "medida_control": "Lista de chequeo digitalizada con registro fotográfico y plazos de cierre de hallazgos."}, {"id": 25, "termino": "Vigilancia epidemiológica ocupacional (SVE)", "categoria": "Salud ocupacional en TI", "definicion": "Recolección sistemática, análisis e interpretación de datos sobre la salud de los trabajadores expuestos a un factor de riesgo específico, con el fin de detectar precozmente alteraciones y orientar acciones preventivas.", "ejemplo_real": "Con base en los exámenes médicos periódicos de los 48 trabajadores de AndesCore, se crea un SVE Osteomuscular y Visual que realiza seguimiento semestral a los programadores con síntomas tempranos.", "medida_control": "Intervención ergonómica individualizada y remisión oportuna a medicina laboral."}, {"id": 26, "termino": "Riesgo eléctrico", "categoria": "Seguridad eléctrica e infraestructura", "definicion": "Posibilidad de circulación de corriente eléctrica a través del cuerpo humano o de generación de arcos eléctricos, incendios o explosiones originados por instalaciones, equipos o baterías energizadas (RETIE).", "ejemplo_real": "Sobrecarga de multitomas en una isla de trabajo de AndesCore donde se conectan simultáneamente seis portátiles, doce monitores, cargadores y un calentador portátil.", "medida_control": "Prohibición de conexión en cascada de multitomas, circuitos regulados dedicados y mantenimiento termográfico de tableros."}, {"id": 27, "termino": "Confort térmico e iluminación", "categoria": "Higiene industrial", "definicion": "Condiciones ambientales de temperatura, humedad, velocidad del aire y niveles lumínicos (lux) que permiten al trabajador desarrollar sus tareas sin fatiga física ni visual.", "ejemplo_real": "En el área de desarrollo de AndesCore se garantiza una iluminación entre 300 y 500 lux sin deslumbramiento directo sobre pantallas y una temperatura entre 20 °C y 23 °C, diferenciada de la sala de racks (18 °C).", "medida_control": "Mediciones higiénicas anuales (luxometría y confort térmico) y mantenimiento de luminarias LED y sistemas HVAC."}, {"id": 28, "termino": "Brigada de emergencias", "categoria": "Preparación ante emergencias", "definicion": "Grupo de trabajadores organizados, capacitados y entrenados para prevenir y controlar situaciones de emergencia en sus fases iniciales (evacuación, primeros auxilios y control de conatos de incendio).", "ejemplo_real": "Seis colaboradores de AndesCore conforman la brigada integral y saben operar extintores de agente limpio (Solkaflam/CO2) adecuados para incendios eléctricos en la sala de servidores sin dañar los equipos.", "medida_control": "Capacitación certificada semestral y dotación de chalecos, linternas y radios de comunicación."}, {"id": 29, "termino": "RAEE (Residuos de Aparatos Eléctricos y Electrónicos)", "categoria": "Gestión ambiental y SST", "definicion": "Aparatos eléctricos o electrónicos que han alcanzado el final de su vida útil y pasan a ser residuos, los cuales requieren manejo diferenciado por contener sustancias peligrosas y materiales recuperables (Ley 1672 de 2013).", "ejemplo_real": "Al renovar 15 computadores portátiles, 8 monitores y 4 baterías de UPS en AndesCore, se almacenan temporalmente en un área ventilada y seca antes de entregarlos a un gestor ambiental licenciado.", "medida_control": "Certificado de disposición final de RAEE y prohibición de almacenamiento prolongado en pasillos o bodegas improvisadas."}, {"id": 30, "termino": "SG-SST (Sistema de Gestión de la Seguridad y Salud en el Trabajo)", "categoria": "Marco legal y reporte", "definicion": "Proceso lógico y por etapas, basado en la mejora continua (ciclo PHVA), que incluye la política, organización, planificación, aplicación, evaluación, auditoría y acciones de mejora con el objetivo de anticipar, reconocer, evaluar y controlar los riesgos laborales (Decreto 1072 de 2015).", "ejemplo_real": "AndesCore Soluciones Digitales S.A.S. articula su matriz IPER, las inspecciones al cuarto de racks, el programa de teletrabajo seguro y el plan de emergencias dentro de un plan anual de trabajo del SG-SST evaluado mediante indicadores de estructura, proceso y resultado.", "medida_control": "Evaluación anual de estándares mínimos (Resolución 0312 de 2019) y revisión por la alta dirección."}];

// Pestañas principales
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

// 1. Matriz de Peligros
const filterRiesgo = document.getElementById("filterRiesgo");
const filterArea = document.getElementById("filterArea");
const filterClasificacion = document.getElementById("filterClasificacion");
const matrizBody = document.getElementById("matrizBody");
const matrizStats = document.getElementById("matrizStats");

function renderMatriz() {
  const rVal = filterRiesgo.value;
  const aVal = filterArea.value;
  const cVal = filterClasificacion.value;

  const filtered = IPER_DATA.filter((item) => {
    return (rVal === "ALL" || item.nivel_riesgo === rVal) &&
           (aVal === "ALL" || item.area === aVal) &&
           (cVal === "ALL" || item.clasificacion === cVal);
  });

  matrizStats.textContent = `Mostrando ${filtered.length} de ${IPER_DATA.length} registros en la Matriz IPER`;

  matrizBody.innerHTML = filtered.map((item) => `
    <tr>
      <td><strong>${item.id}</strong></td>
      <td>${item.area}</td>
      <td><span class="tag-soft">${item.clasificacion}</span></td>
      <td>${item.peligro}</td>
      <td>${item.efecto}</td>
      <td><span class="risk-badge risk-${item.nivel_riesgo}">${item.nivel_riesgo}</span></td>
      <td>${item.controles}</td>
    </tr>
  `).join("");
}

[filterRiesgo, filterArea, filterClasificacion].forEach((el) => el.addEventListener("change", renderMatriz));
document.getElementById("btnResetFilters").addEventListener("click", () => {
  filterRiesgo.value = "ALL";
  filterArea.value = "ALL";
  filterClasificacion.value = "ALL";
  renderMatriz();
});
renderMatriz();

// 2. Pausas Activas
const routineContainer = document.getElementById("routineContainer");
function renderRoutine(key) {
  const r = ROUTINES[key];
  routineContainer.innerHTML = `
    <div class="card-top">
      <h3>${r.title}</h3>
      <span class="tag-soft">Duración: ${r.duration}</span>
    </div>
    <div class="routine-steps">
      ${r.steps.map((s) => `
        <div class="step-box">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      `).join("")}
    </div>
  `;
}

document.querySelectorAll(".routine-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".routine-btn").forEach((b) => {
      b.classList.remove("active", "btn-primary");
      b.classList.add("btn-secondary");
    });
    btn.classList.add("active", "btn-primary");
    btn.classList.remove("btn-secondary");
    renderRoutine(btn.dataset.routine);
  });
});
renderRoutine("manos");

// 3. Temporizadores de Fatiga
function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

let sec20 = 20 * 60;
let int20 = null;
const display20 = document.getElementById("timer20Display");
const miniDisplay = document.getElementById("miniTimerDisplay");
const status20 = document.getElementById("timer20Status");
const alertBanner = document.getElementById("fatigueAlert");

function update20UI() {
  const txt = formatTime(sec20);
  display20.textContent = txt;
  miniDisplay.textContent = txt;
}

document.getElementById("btn20Start").addEventListener("click", () => {
  if (int20) return;
  status20.textContent = "Ciclo 20-20-20 en ejecución...";
  int20 = setInterval(() => {
    sec20--;
    update20UI();
    if (sec20 <= 0) {
      clearInterval(int20);
      int20 = null;
      sec20 = 20 * 60;
      update20UI();
      status20.textContent = "¡Tiempo cumplido! Mira a 20 pies (~6 m) por 20 segundos.";
      alertBanner.hidden = false;
      alertBanner.textContent = "Alerta 20-20-20: Descansa la vista 20 segundos enfocando a lo lejos y parpadea.";
    }
  }, 1000);
});

document.getElementById("btn20Pause").addEventListener("click", () => {
  clearInterval(int20);
  int20 = null;
  status20.textContent = "Temporizador 20-20-20 en pausa.";
});

document.getElementById("btn20Reset").addEventListener("click", () => {
  clearInterval(int20);
  int20 = null;
  sec20 = 20 * 60;
  update20UI();
  status20.textContent = "Ciclo reiniciado (20:00).";
});

let secBreak = 5 * 60;
let intBreak = null;
const displayBreak = document.getElementById("timerBreakDisplay");
const statusBreak = document.getElementById("timerBreakStatus");

document.getElementById("btnBreakStart").addEventListener("click", () => {
  if (intBreak) return;
  statusBreak.textContent = "Pausa activa en marcha. Realiza estiramientos suaves.";
  intBreak = setInterval(() => {
    secBreak--;
    displayBreak.textContent = formatTime(secBreak);
    if (secBreak <= 0) {
      clearInterval(intBreak);
      intBreak = null;
      secBreak = 5 * 60;
      displayBreak.textContent = formatTime(secBreak);
      statusBreak.textContent = "¡Pausa activa completada! Regresa a tu puesto con postura ergonómica.";
      alertBanner.hidden = false;
      alertBanner.textContent = "Pausa activa finalizada: Verifica altura de monitor, apoyo lumbar y postura de muñecas.";
    }
  }, 1000);
});

document.getElementById("btnBreakPause").addEventListener("click", () => {
  clearInterval(intBreak);
  intBreak = null;
  statusBreak.textContent = "Pausa activa detenida.";
});

document.getElementById("btnBreakReset").addEventListener("click", () => {
  clearInterval(intBreak);
  intBreak = null;
  secBreak = 5 * 60;
  displayBreak.textContent = formatTime(secBreak);
  statusBreak.textContent = "Pausa activa reiniciada (05:00).";
});

// 4. Galería Antes / Después (20 casos)
const filterGalleryArea = document.getElementById("filterGalleryArea");
const galleryGrid = document.getElementById("galleryGrid");

function renderGallery() {
  const area = filterGalleryArea.value;
  const items = GALLERY_DATA.filter((g) => area === "ALL" || g.area === area);
  galleryGrid.innerHTML = items.map((g) => `
    <article class="card-item">
      <div class="card-top">
        <strong>${g.codigo} · ${g.area}</strong>
        <span class="tag-soft">${g.clasificacion}</span>
      </div>
      <h4>${g.titulo}</h4>
      <div class="state-box state-antes"><strong>Antes:</strong> ${g.antes}</div>
      <div class="state-box state-despues"><strong>Después:</strong> ${g.despues}</div>
      <p style="font-size:0.85rem;color:#475569;"><strong>Control:</strong> ${g.control}</p>
    </article>
  `).join("");
}
filterGalleryArea.addEventListener("change", renderGallery);
renderGallery();

// 5. Buscador en vivo del Glosario (30 términos)
const glossarySearch = document.getElementById("glossarySearch");
const glossaryCategory = document.getElementById("glossaryCategory");
const glossaryGrid = document.getElementById("glossaryGrid");
const glossaryCount = document.getElementById("glossaryCount");

const categories = [...new Set(GLOSSARY_DATA.map((x) => x.categoria))];
categories.forEach((cat) => {
  const opt = document.createElement("option");
  opt.value = cat;
  opt.textContent = cat;
  glossaryCategory.appendChild(opt);
});

function renderGlossary() {
  const q = glossarySearch.value.trim().toLowerCase();
  const cat = glossaryCategory.value;

  const list = GLOSSARY_DATA.filter((item) => {
    const matchCat = cat === "ALL" || item.categoria === cat;
    const matchText = !q ||
      item.termino.toLowerCase().includes(q) ||
      item.definicion.toLowerCase().includes(q) ||
      item.ejemplo_real.toLowerCase().includes(q) ||
      item.medida_control.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  glossaryCount.textContent = `Mostrando ${list.length} de ${GLOSSARY_DATA.length} términos SST`;
  glossaryGrid.innerHTML = list.map((item) => `
    <article class="card-item">
      <div class="card-top">
        <strong>#${item.id} · ${item.termino}</strong>
        <span class="tag-soft">${item.categoria}</span>
      </div>
      <p style="font-size:0.9rem;">${item.definicion}</p>
      <p style="font-size:0.85rem;color:#334155;"><strong>Ejemplo real:</strong> ${item.ejemplo_real}</p>
      <p style="font-size:0.85rem;color:#0f766e;"><strong>Control SST:</strong> ${item.medida_control}</p>
    </article>
  `).join("");
}

glossarySearch.addEventListener("input", renderGlossary);
glossaryCategory.addEventListener("change", renderGlossary);
renderGlossary();
