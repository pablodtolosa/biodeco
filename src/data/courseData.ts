import { ModuleData, IntakeCohort, SymptomEntry, Testimonial, FAQItem } from '../types';

export const ALL_MODULES: ModuleData[] = [
  {
    id: 'mod-1',
    number: '01',
    title: 'Fundamentos de la Nueva Medicina Germánica',
    subtitle: 'Las 5 Leyes Biológicas del Dr. Hamer. Comprendiendo la brújula biológica.',
    description: 'Estudio exhaustivo de los principios científicos descubiertos por el Dr. Ryke Geerd Hamer. Aprenderás a descifrar cómo cada síntoma físico corresponde a un Programa SBS (Programa Biológico Especial de la Naturaleza) iniciado por un DHS (Síndrome de Dirk Hamer) o choque biológico inesperado.',
    durationHours: 20,
    topics: [
      'El impacto del DHS (Dirk Hamer Syndrom) en la psique, cerebro y órgano',
      'Primera Ley Biológica: La Ley de Hierro del Cáncer y los SBS',
      'Segunda Ley Biológica: La bifasicidad de las enfermedades (Normotonía, Simpaticotonía y Vagotonía)',
      'Tercera Ley Biológica: El sistema ontogenético de los programas biológicos',
      'Cuarta Ley Biológica: El papel beneficioso de los microbios (bacterias, hongos y virus)',
      'Quinta Ley Biológica: La Quintaesencia. Comprender el sentido biológico de los síntomas'
    ],
    biologicalLaws: ['1ª Ley: Ley de Hierro', '2ª Ley: Bifasicidad', '3ª Ley: Sistema Ontogenético', '4ª Ley: Microbios', '5ª Ley: Quintaesencia'],
    keyTakeaway: 'Cambiarás para siempre la forma de entender la enfermedad: de un "error de la naturaleza" a una respuesta biológica sensata de supervivencia.'
  },
  {
    id: 'mod-2',
    number: '02',
    title: 'Origen Emocional de los Síntomas',
    subtitle: 'Mapeo del cerebro y los órganos. Conflictos de supervivencia y desvalorización.',
    description: 'Análisis detallado de la cartografía cerebral. Cómo cada capa germinativa (Endodermo, Mesodermo Antiguo, Mesodermo Nuevo, Ectodermo) reacciona ante vivencias específicas como conflictos de bocado, protección, desvalorización o separación.',
    durationHours: 24,
    topics: [
      'Tronco Cerebral y Endodermo: Conflictos de Bocado Indigerible',
      'Cerebelo y Mesodermo Antiguo: Conflictos de Ataque a la Integridad y Protección',
      'Sustancia Blanca y Mesodermo Nuevo: Conflictos de Desvalorización y Pérdida de Autoestima',
      'Corteza Cerebral y Ectodermo: Conflictos Territoriales, de Separación y Susto',
      'Foco de Hamer en tomografía computarizada cerebral (TAC sin contraste)'
    ],
    keyTakeaway: 'Aprenderás a relacionar exactamente el órgano afectado con el tipo de vivencia emocional no resuelta.'
  },
  {
    id: 'mod-3',
    number: '03',
    title: 'Proyecto Sentido y Árbol Genealógico',
    subtitle: 'Lealtades invisibles. Cómo nuestras raíces influyen en nuestro presente biológico.',
    description: 'Exploración de la etapa perianal y la transmisión transgeneracional de conflictos. Descubrirás los mandatos inconscientes grabados desde 9 meses antes de la concepción hasta los 3 años de vida.',
    durationHours: 22,
    topics: [
      'El concepto del Proyecto Sentido según Marc Fréchet',
      'Los deseos no conscientes de los padres en la concepción',
      'Transgeneracional: Estudio y confección del Genosociograma',
      'Síndrome del Yaciente, Dobles y Lealtades Familiares Invisibles',
      'Secretos de familia, duelos no elaborados y repeticiones cíclicas'
    ],
    keyTakeaway: 'Desarticularás mandatos familiares heredados para liberar a tu biología de cargas ajenas.'
  },
  {
    id: 'mod-4',
    number: '04',
    title: 'Práctica Terapéutica y Ética Profesional',
    subtitle: 'Herramientas de consulta. Abordaje del consultante y protocolo de acompañamiento.',
    description: 'Metodología paso a paso para la anamnesis biológica en sesión individual. Cómo guiar al consultante a tomar conciencia, desarmar el raíl o anclaje del conflicto y activar la fase de reparación sin entrar en pánico.',
    durationHours: 25,
    topics: [
      'Estructura de la primera entrevista de Biodecodificación',
      'Preguntas quirúrgicas para encontrar el momento exacto del DHS',
      'Identificación de Raíles / Alergias y Desencadenantes Ambientales',
      'Manejo de la Crisis Epiléctoide o Epicrisis con seguridad y templanza',
      'Límites éticos, complementariedad con la medicina oficial y consentimiento informado'
    ],
    keyTakeaway: 'Obtendrás un protocolo clínico probado para acompañar consultantes con empatía, profesionalismo y precisión.'
  },
  {
    id: 'mod-5',
    number: '05',
    title: 'Aparato Digestivo y Metabolismo Biológico',
    subtitle: 'Bocado de alimento, afecto y subsistencia. Hígado, estómago e intestinos.',
    description: 'Análisis profundo de la digestión en su dimensión biológico-emocional. Desde la boca hasta el colon: úlceras, gastritis, vesícula biliar, páncreas, enfermedad celíaca y sobrepeso.',
    durationHours: 20,
    topics: [
      'Boca y Esófago: Atrapar y tragar el bocado',
      'Estómago y Duodeno: Contrariedad indigesta en el territorio',
      'Hígado y Páncreas: Conflicto de morir de hambre y lucha por la supervivencia',
      'Intestino Delgado y Grueso: Fealdad indigerible y no poder evacuar la porquería',
      'El peso corporal y el sentido biológico de la retención de líquidos (Conductos Colectores del Riñón)'
    ],
    keyTakeaway: 'Aprenderás a descifrar patologías digestivas y desórdenes metabólicos desde su causa emocional.'
  },
  {
    id: 'mod-6',
    number: '06',
    title: 'Sistema Osteoarticular y Muscular',
    subtitle: 'La desvalorización profunda, la estructura y el movimiento.',
    description: 'Comprensión de los huesos, articulaciones, tendones y cartílagos. Artritis, artrosis, hernias discales, escoliosis, osteoporosis y dolores musculares crónicos.',
    durationHours: 20,
    topics: [
      'Columna Cervical, Dorsal y Lumbar: Cargas familiares y dobleces de desvalorización',
      'Hombros, Codos y Manos: Conflicto de retener, empujar o no poder abrazar',
      'Caderas, Rodillas y Tobillos: Desvalorización en la dirección de vida y la deportividad',
      'Fibromialgia: El conflicto central de dirección, desvalorización y atrapamiento',
      'Fase de curación: La inflamación y el dolor reparador'
    ],
    keyTakeaway: 'Descubrirás cómo los huesos y articulaciones revelan la autoimagen y el sentimiento de idoneidad del consultante.'
  },
  {
    id: 'mod-7',
    number: '07',
    title: 'La Piel, Sentido del Tacto y Separación',
    subtitle: 'Epidermis, Dermis y tejido celular subcutáneo. El mapa del contacto humano.',
    description: 'Análisis de la dermatología holística: Eccemas, psoriasis, acné, vitíligo, melanoma, verrugas y herpes. La Piel como frontera de comunicación y frontera del territorio.',
    durationHours: 18,
    topics: [
      'Epidermis (Ectodermo): Conflicto de separación dolorosa o pérdida de contacto',
      'Dermis (Mesodermo Antiguo): Conflicto de mancilla, suciedad, desfiguración y ataque',
      'Psoriasis: El doble conflicto de separación activa y en reparación',
      'Vitíligo y Melanoma: La pérdida de pigmento y la búsqueda de luz o protección intensa',
      'Alergias cutáneas y la memoria del entorno en el momento del DHS'
    ],
    keyTakeaway: 'Aprenderás a rastrear los conflictos de contacto querido o rechazado detrás de las afecciones dermatológicas.'
  },
  {
    id: 'mod-8',
    number: '08',
    title: 'Sistema Respiratorio y Cardiovósculo-Arterial',
    subtitle: 'Amenaza en el territorio, miedo a la muerte y flujo de vida.',
    description: 'Estudio de los pulmones, bronquios, laringe, corazón y vasos sanguíneos. Asma, neumonía, hipertensión, arritmias y afecciones coronarias.',
    durationHours: 20,
    topics: [
      'Parenquima Pulmonar: Miedo arcaico a la muerte súbita o asfixia',
      'Bronquios y Laringe: Conflicto de susto o amenaza territorial en el entorno',
      'Asma Bronquial y Laríngeo: Constelación esquizofrenica de la corteza motora/sensorial',
      'Arterias Coronarias y Miocardio: Pérdida del territorio y sobreesfuerzo abrumador',
      'Hipertensión e Hipotensión: Conflicto de líquido y presión por no encontrar la salida'
    ],
    keyTakeaway: 'Aprenderás a abordar situaciones de ansiedad respiratoria y patologías vasculares con precisión clínica.'
  },
  {
    id: 'mod-9',
    number: '09',
    title: 'Constelaciones Cerebrales y Salud Mental',
    subtitle: 'Trastornos del ánimo, ansiedad, pánico y desórdenes del comportamiento.',
    description: 'El nivel más avanzado de la Nueva Medicina Germánica. Cuando dos focos de Hamer simultáneos se activan en hemisferios cerebrales opuestos, se generan estados de constelación (Mano-Depresiva, Ansiosa, Planante, Mítica).',
    durationHours: 25,
    topics: [
      'Concepto de Constelación Cerebral según el Dr. Hamer',
      'Constelación del Planeador, Mitomanía y Autismo',
      'Constelación Mania-Depresiva y oscilaciones del estado de ánimo',
      'Ataques de pánico, fobias y conductas compulsivas',
      'Manejo seguro en la consulta terapéutica sin interferir con psiquiatría'
    ],
    keyTakeaway: 'Comprenderás los comportamientos psíquicos como mecanismos de emergencia diseñados para salvar la vida en dilemas extremos.'
  },
  {
    id: 'mod-10',
    number: '10',
    title: 'Supervisión de Casos Reales y Certificación',
    subtitle: 'Presentación de tesina, práctica supervisada en vivo y diplomado final.',
    description: 'Módulo integrador final. Presentación de casos clínicos reales atendidos por los estudiantes, revisión conjunta con Patricia Kowalczuk, examen teórico-práctico y entrega del Certificado Profesional de Terapeuta.',
    durationHours: 30,
    topics: [
      'Análisis clínico de 5 casos reales supervisados por Patricia Kowalczuk',
      'Role-playing de consulta en vivo entre pares',
      'Construcción de la tesina o trabajo final de integración',
      'Creación de marca personal para el terapeuta e inserción profesional',
      'Ceremonia de graduación y entrega del Diploma de Terapeuta en Biodecodificación'
    ],
    keyTakeaway: 'Saldrás capacitado con confianza real para ejercer la consulta profesional o integrar estas herramientas a tu práctica actual.'
  }
];

export const INTAKE_COHORTS: IntakeCohort[] = [
  {
    id: 'cohort-sept-2026',
    name: 'Cohorte Primavera - Septiembre 2026',
    startDate: '12 de Septiembre, 2026',
    schedule: 'Sábados quincenales de 10:00 a 13:00 hs (Arg/Uru)',
    modality: 'Zoom en Vivo + Aula Virtual 24/7',
    status: 'Inscripciones Abiertas',
    spotsLeft: 8,
    priceUSD: 450,
    priceARS: 420000,
    installmentsUSD: '3 cuotas sin interés de $150 USD'
  },
  {
    id: 'cohort-oct-2026',
    name: 'Cohorte Intensiva - Octubre 2026',
    startDate: '05 de Octubre, 2026',
    schedule: 'Lunes y Miércoles de 19:00 a 21:00 hs (Arg/Uru)',
    modality: 'Zoom en Vivo + Aula Virtual 24/7',
    status: 'Últimos Cupos',
    spotsLeft: 3,
    priceUSD: 450,
    priceARS: 420000,
    installmentsUSD: '3 cuotas sin interés de $150 USD'
  },
  {
    id: 'cohort-asincrono',
    name: 'Formación 100% A tu Propio Ritmo',
    startDate: 'Acceso Inmediato al Inscribirte',
    schedule: 'Clases grabadas en HD + Tutoría quincenal',
    modality: 'Aula Virtual de por vida + Comunidad Discord',
    status: 'Inscripciones Abiertas',
    spotsLeft: 15,
    priceUSD: 380,
    priceARS: 350000,
    installmentsUSD: '3 cuotas sin interés de $126 USD'
  }
];

export const SYMPTOM_DATABASE: SymptomEntry[] = [
  {
    id: 'sym-1',
    symptomName: 'Gastritis y Úlcera Gástrica',
    category: 'Digestivo',
    organ: 'Curvatura menor del estómago / Píloro',
    emotionalConflict: 'Contrariedad territorial indigerible o rencor dentro del territorio.',
    biologicalSense: 'En la fase activa se ulcera la mucosa para ensanchar la luz del estómago y digerir mejor la contrariedad.',
    activePhaseDescription: 'Ulceración asintomática o leve molestia. Dolor tipo quemazón intenso en fase de reparación.',
    healingPhaseDescription: 'Inflamación, gastritis franca, reparación mediante edema e hinchazón.',
    reflectionQuestion: '¿Qué situación en tu casa, trabajo o relación te resulta indigesta y no logras aceptar ni tragar?'
  },
  {
    id: 'sym-2',
    symptomName: 'Eccema y Dermatitis',
    category: 'Piel',
    organ: 'Epidermis (Capa superficial)',
    emotionalConflict: 'Conflicto de separación dolorosa o pérdida no deseada de contacto físico.',
    biologicalSense: 'En la fase activa hay pérdida de sensibilidad para no sentir la ausencia del ser querido.',
    activePhaseDescription: 'Piel fría, escamosa, pérdida de sensibilidad local.',
    healingPhaseDescription: 'Enrojecimiento, picazón intensa, erupción y eccema húmedo (fase de reparación biológica).',
    reflectionQuestion: '¿A quién extrañas tocar o abrazar? O al revés: ¿de quién te gustaría haberte separado o protegido?'
  },
  {
    id: 'sym-3',
    symptomName: 'Dolor Lumbar y Lumbalgia',
    category: 'Osteoarticular',
    organ: 'Columna Lumbar (L1 - L5)',
    emotionalConflict: 'Desvalorización central en la estructura o sentir falta de apoyo económico/familiar.',
    biologicalSense: 'Necrosis/descalcificación ósea en fase activa para luego reconstruirse más fuerte en fase de reparación.',
    activePhaseDescription: 'Descalcificación asintomática.',
    healingPhaseDescription: 'Dolor intenso, inflamación, lumbalgia de reparación cuando la persona vuelve a sentirse valiosa o apoyada.',
    reflectionQuestion: '¿Sentiste que no tenías respaldo suficiente o que llevabas un peso demasiado grande sobre tu espalda?'
  },
  {
    id: 'sym-4',
    symptomName: 'Migraña y Cefalea',
    category: 'Nervioso',
    organ: 'Envoltura cerebral y vasculatura cranial',
    emotionalConflict: 'Desvalorización intelectual intensa o intento de controlar racionalmente un conflicto indeseado.',
    biologicalSense: 'Aumento del edema cerebral en fase vagotónica de reparación tras haber resuelto una gran preocupación mental.',
    activePhaseDescription: 'Preocupación constante, frente fría, insomnio de 1 a 4 AM.',
    healingPhaseDescription: 'Dolor pulsátil de cabeza, fotofobia, náuseas debido al edema reparador del Foco de Hamer.',
    reflectionQuestion: '¿Qué pensamiento destructivo o autocrítica estabas teniendo justo antes de que te calmases y empezase el dolor?'
  },
  {
    id: 'sym-5',
    symptomName: 'Asma Bronquial',
    category: 'Respiratorio',
    organ: 'Músculos bronquiales (Corteza motora)',
    emotionalConflict: 'Conflicto de amenaza o susto en el territorio ("alguien invade mi espacio y me ahoga").',
    biologicalSense: 'Parálisis o espasmo muscular para evitar inhalar el peligro ambiental.',
    activePhaseDescription: 'Espasmo respiratorio, sensación de sofocamiento.',
    healingPhaseDescription: 'Tos reparadora con expulsión de secreciones y normalización del tono muscular.',
    reflectionQuestion: '¿En qué lugar de tu vida te sientes amenazado, asfixiado o sin espacio propio para respirar libremente?'
  },
  {
    id: 'sym-6',
    symptomName: 'Hipotiroidismo',
    category: 'Endocrino',
    organ: 'Glándula Tiroides (Conductos tiroideos o Acinos)',
    emotionalConflict: 'Sentirse demasiado lento para atrapar la oportunidad o el bocado. "No llego a tiempo".',
    biologicalSense: 'En la fase de reparación se reduce la función glandular cuando la persona tiró la toalla o siente que nada vale la pena apresurar.',
    activePhaseDescription: 'Aumento metabólico sutil.',
    healingPhaseDescription: 'Fatiga, lentitud, aumento de peso, sensación de que el tiempo transcurre lento.',
    reflectionQuestion: '¿Te sentiste impotente frente a la exigencia de rapidez o tuviste prisa extrema por lograr algo?'
  },
  {
    id: 'sym-7',
    symptomName: 'Cistitis e Infección Urinaria',
    category: 'Digestivo',
    organ: 'Mucosa de la vejiga / Uretra',
    emotionalConflict: 'Imposibilidad de delimitar los límites del propio territorio ("no puedo marcar mi espacio").',
    biologicalSense: 'Ulceración para aumentar la capacidad de almacenar orina y así poder marcar los límites.',
    activePhaseDescription: 'Ulceración silenciosa.',
    healingPhaseDescription: 'Ardor al orinar, ganas frecuentes, inflamación reparadora de la mucosa.',
    reflectionQuestion: '¿Quién invadió tus límites personales o tus decisiones sin pedirte permiso?'
  },
  {
    id: 'sym-8',
    symptomName: 'Hipertensión Arterial',
    category: 'Corazón y Sangre',
    organ: 'Vasos sanguíneos y pared del miocardio',
    emotionalConflict: 'Conflicto de líquido y presión por tener que esforzarse para no derrumbarse emocionalmente.',
    biologicalSense: 'Aumento de la presión hidráulica para bombear la sangre hacia el frente durante el combate o la huida.',
    activePhaseDescription: 'Constricción arterial y presión sostenida alta.',
    healingPhaseDescription: 'Normalización progresiva cuando se libera el control desmedido.',
    reflectionQuestion: '¿Qué situación de tensión contienes constantemente para no mostrar vulnerabilidad?'
  },
  {
    id: 'sym-9',
    symptomName: 'Insomnio del Tercer Trimestre de la Noche (2 a 5 AM)',
    category: 'Nervioso',
    organ: 'Sistema Nervioso Autónomo',
    emotionalConflict: 'Simpaticotonía activa. El cerebro inconsciente mantiene alerta al organismo para resolver el peligro.',
    biologicalSense: 'Estar despierto en horas oscuras para vigilar el territorio y hallar la solución al DHS.',
    activePhaseDescription: 'Pensamientos recurrentes, manos y pies fríos a la madrugada.',
    healingPhaseDescription: 'Sueno profundo e insuperable durante la tarde (vagotonía de reparación).',
    reflectionQuestion: '¿Cuál es el problema pendiente que tu mente intenta resolver mientras duermes?'
  },
  {
    id: 'sym-10',
    symptomName: 'Problemas de Visión (Miopía y Astigmatismo)',
    category: 'Nervioso',
    organ: 'Cristalino y Retina',
    emotionalConflict: 'Miedo por la espalda o peligro lejano al que hay que prestar atención cercana.',
    biologicalSense: 'Modificar el foco ocular para reaccionar ante lo que se aproxima sin ser visto.',
    activePhaseDescription: 'Cambio de curvatura o visión borrosa puntual.',
    healingPhaseDescription: 'Estabilización de la agudeza cuando disminuye el miedo ambiental.',
    reflectionQuestion: '¿Qué no quisiste ver en tu entorno cercano o qué temías que ocurriera en el futuro?'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dra. María Elena Rostagno',
    role: 'Médica Generalista y Graduada Cohorte 2024',
    avatarUrl: 'assets/img/testimonio_3.avif',
    quote: 'La formación con Patricia Kowalczuk cambió radicalmente mi práctica médica. Las 5 Leyes Biológicas me permitieron comprender el origen real de los síntomas de mis pacientes y acompañarlos sin pánico.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Lic. Gonzalo Fernández',
    role: 'Psicólogo Clínico y Terapeuta Holístico',
    avatarUrl: 'assets/img/testimonio_2.avif',
    quote: 'Explicaciones claras, pedagogía impecable y un nivel ético profesional extraordinario. Patricia combina el rigor científico con una calidez humana que conmueve.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Carla Silveyra',
    role: 'Consultante y Terapeuta egresada',
    avatarUrl:'assets/img/testimonio_1.avif',
    //avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    quote: 'Llegué con gastritis crónica de 8 años que ningún tratamiento aliviaba. En el Módulo 5 comprendí mi conflicto territorial y en semanas el síntoma remitió completamente. ¡Eternamente agradecida!',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: '¿Se requieren conocimientos previos de medicina para realizar la formación?',
    answer: 'No es requisito excluyente. El programa está diseñado pedagógicamente desde cero para que tanto profesionales de la salud (médicos, psicólogos, enfermeros) como personas interesadas en su propio proceso de sanación puedan asimilar los contenidos con absoluta claridad.'
  },
  {
    question: '¿Las clases quedan grabadas si no puedo asistir en vivo?',
    answer: '¡Sí, absolutamente! Todas las clases de Zoom en vivo se suben al Aula Virtual en calidad HD dentro de las 24 horas hábiles siguientes, junto con los PDFs de estudio, mapas de Focos de Hamer y bibliografía complementaria.'
  },
  {
    question: '¿Qué tipo de certificación se otorga al finalizar?',
    answer: 'Al cumplir con la asistencia (o visualización de clases), entrega de trabajos prácticos y aprobación de la tesina final de supervisión, recibirás el Certificado Diplomado de "Terapeuta en Biodecodificación y Nueva Medicina Germánica", avalado por el Instituto Patricia Kowalczuk.'
  },
  {
    question: '¿Cuáles son los medios de pago aceptados?',
    answer: 'Para Argentina aceptamos Transferencia Bancaria (-15% de descuento directo), MercadoPago y Tarjeta de Crédito en cuotas. Para estudiantes internacionales de Uruguay, Chile, España, México, Colombia y resto del mundo aceptamos PayPal, Stripe y Transferencia en USD / EUR.'
  }
];
