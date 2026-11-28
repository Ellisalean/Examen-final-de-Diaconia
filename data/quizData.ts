import { Question, QuestionType } from '../types';

import heroBannerImg from '../src/assets/images/diaconia_hero_banner_1795845114606.jpg';
import historiaImg from '../src/assets/images/diaconia_historia_iglesia_1795845117453.jpg';
import liderazgoImg from '../src/assets/images/diaconia_liderazgo_servicio_1795845118369.jpg';
import visitacionImg from '../src/assets/images/diaconia_visitacion_hogar_1795845119928.jpg';
import compasionImg from '../src/assets/images/diaconia_compasion_comunidad_1795845119605.jpg';
import mayordomiaImg from '../src/assets/images/diaconia_mayordomia_tesoro_1795845120838.jpg';

export const COURSE_IMAGES = {
  heroBanner: heroBannerImg,
  historia: historiaImg,
  liderazgo: liderazgoImg,
  visitacion: visitacionImg,
  compasion: compasionImg,
  mayordomia: mayordomiaImg,
};

export const quizQuestions: Question[] = [
  // =========================================================================
  // CAPÍTULO 1 — LAS BASES DEL DIACONADO
  // =========================================================================
  {
    id: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapter: 'Capítulo 1 · Las bases del diaconado',
    typeLabel: 'Opción Múltiple',
    questionText:
      'Según el capítulo 1, ¿quién es el modelo supremo del ministerio diaconal y qué sentido original transmite el vocablo griego «diakonos»?',
    instruction: 'Selecciona la única respuesta correcta entre las cuatro opciones.',
    image: historiaImg,
    imageCaption: 'La mesa del servicio humilde en la iglesia primitiva',
    points: 5,
    options: [
      {
        id: 'a',
        text: 'El apóstol Pedro, y el término griego significa «administrador de tribunales eclesiásticos».',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Jesucristo (Marcos 10:45), y el término alude al siervo presuroso que levanta polvo sirviendo a la mesa.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Esteban, y el término designa exclusivamente al predicador itinerante de las sinagogas.',
        isCorrect: false,
      },
      {
        id: 'd',
        text: 'Los levitas del templo, y el término significa «guardián ceremonial del altar».',
        isCorrect: false,
      },
    ],
    explanation:
      'En Marcos 10:45 Jesús se presenta como el modelo supremo («no vino para ser servido, sino para servir»). Etimológicamente, diakonos proviene de dia (a través) y konis (polvo), retratando a un siervo diligente que atiende con prontitud a la mesa.',
  },
  {
    id: 2,
    type: QuestionType.DRAG_THE_WORDS,
    chapter: 'Capítulo 1 · Las bases del diaconado',
    typeLabel: 'Arrastrar Palabras',
    questionText:
      'Completa la síntesis bíblica sobre los fundamentos del diaconado arrastrando o seleccionando las palabras correctas en cada espacio.',
    instruction: 'Arrastra cada palabra del banco hacia el espacio correspondiente (o haz clic en una palabra y luego en el espacio).',
    image: historiaImg,
    imageCaption: 'Fundamentos escriturales de la función y el oficio diaconal',
    points: 5,
    dragWordsTemplate:
      'El término griego diakonos significa esencialmente {{0}}. En el Nuevo Testamento, el pasaje de {{1}} describe principalmente la función práctica de atender las necesidades de la congregación, mientras que {{2}} marca el establecimiento oficial del oficio permanente dentro de la iglesia local.',
    dragWordsBank: [
      'siervo',
      'Hechos 6',
      '1 Timoteo 3',
      'gobernante',
      'Apocalipsis 2',
    ],
    dragWordsCorrect: {
      '0': 'siervo',
      '1': 'Hechos 6',
      '2': '1 Timoteo 3',
    },
    explanation:
      'Humberto Pérez señala que diakonos significa «siervo», y distingue los dos pasajes cardinales: Hechos 6:1–6 muestra la función del servicio a las mesas, mientras que 1 Timoteo 3:8–13 institucionaliza oficialmente el oficio.',
  },
  {
    id: 3,
    type: QuestionType.DRAG_AND_DROP,
    chapter: 'Capítulo 1 · Las bases del diaconado',
    typeLabel: 'Emparejar Conceptos',
    questionText:
      'Relaciona cada etapa o reformador de la historia eclesiástica con su aporte o desviación respecto al ministerio diaconal.',
    instruction: 'Arrastra cada época o personaje hacia la descripción histórica que le corresponde.',
    image: historiaImg,
    imageCaption: 'Evolución histórica del diaconado: siglos II al XVI',
    points: 5,
    dragItems: [
      { id: 'd1', text: 'Iglesia Primitiva (siglos II–V)' },
      { id: 'd2', text: 'Edad Media en Occidente' },
      { id: 'd3', text: 'Martín Lutero' },
      { id: 'd4', text: 'Juan Calvino en Ginebra' },
    ],
    dropTargets: [
      {
        id: 't1',
        text: 'Ejerció el diaconado en cuatro áreas: caridad, administración, educación y adoración (ej. plaga de Alejandría y los 7 distritos de Roma).',
      },
      {
        id: 't2',
        text: 'Desvió el oficio hacia el «cursus honorum», convirtiéndolo en un escalón clerical rumbo al sacerdocio mientras las órdenes monásticas asumían la caridad.',
      },
      {
        id: 't3',
        text: 'En la Reforma restauró el vínculo esencial entre el diácono y la «diakonía» entendida como servicio a los pobres.',
      },
      {
        id: 't4',
        text: 'Organizó dos grupos diferenciados de diáconos: unos encargados de administrar las limosnas y otros de cuidar a los enfermos.',
      },
    ],
    correctMapping: {
      t1: 'd1',
      t2: 'd2',
      t3: 'd3',
      t4: 'd4',
    },
    explanation:
      'La historia muestra el auge práctico de los siglos II–V, el declive medieval por clericalización y el «cursus honorum», y la recuperación reformada mediante Lutero (vínculo con la diakonía) y Calvino (dos órdenes de servicio en Ginebra).',
  },

  // =========================================================================
  // CAPÍTULO 2 — EL MINISTERIO DEL DIÁCONO Y LA ELECCIÓN DE LOS OBISPOS
  // =========================================================================
  {
    id: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapter: 'Capítulo 2 · El diácono y la elección de obispos',
    typeLabel: 'Opción Múltiple',
    questionText:
      'Al analizar Hechos 6:1–6, ¿qué señala el autor como la verdadera causa del crecimiento que originó la elección de los siete, y dónde se desarrolla principalmente la labor del diácono?',
    instruction: 'Elige la opción que refleja fielmente la enseñanza del capítulo 2.',
    image: liderazgoImg,
    imageCaption: 'Servicio práctico que fortalece la unidad de la iglesia',
    points: 5,
    options: [
      {
        id: 'a',
        text: 'La iglesia creció gracias a programas asistenciales previos, y la labor del diácono ocurre casi exclusivamente durante el culto dominical.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'El crecimiento provino de la evangelización («la locura de la predicación»), y la labor principal del diácono se realiza fuera del culto, por las casas, como eslabón de unión.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Los diáconos inauguraron desde cero la ayuda a los pobres y su prioridad era reemplazar a los apóstoles en el púlpito.',
        isCorrect: false,
      },
      {
        id: 'd',
        text: 'La elección respondió a una reforma política del Sanedrín y los diáconos debían fiscalizar la autoridad de los pastores.',
        isCorrect: false,
      },
    ],
    explanation:
      'El autor enfatiza que la iglesia no abrió centros de beneficencia para atraer conversos; creció por la predicación del Evangelio. Los siete perfeccionaron (no inauguraron) el servicio, actuaron como eslabón de unión y sirvieron primordialmente fuera del templo, casa por casa.',
  },
  {
    id: 5,
    type: QuestionType.MARK_THE_WORDS,
    chapter: 'Capítulo 2 · El diácono y la elección de obispos',
    typeLabel: 'Marcar Palabras',
    questionText:
      'En el siguiente enunciado, marca únicamente las 4 cualidades que SÍ corresponden a los requisitos bíblicos de Hechos 6:3 y 1 Timoteo 3:1–7 (evita los distractores que el autor descarta).',
    instruction: 'Haz clic sobre las 4 palabras exactas que representan cualidades exigidas por las Escrituras.',
    image: liderazgoImg,
    imageCaption: 'Carácter aprobado por Dios por encima de méritos externos',
    points: 5,
    markWordsPromptHint: 'Marca exactamente 4 palabras bíblicas requeridas',
    markWordsTokens: [
      { text: 'Para', isTarget: false },
      { text: 'servir', isTarget: false },
      { text: 'en', isTarget: false },
      { text: 'la', isTarget: false },
      { text: 'iglesia', isTarget: false },
      { text: 'no', isTarget: false },
      { text: 'se', isTarget: false },
      { text: 'busca', isTarget: false },
      { text: 'riqueza', isTarget: false },
      { text: 'ni', isTarget: false },
      { text: 'popularidad', isTarget: false },
      { text: 'ni', isTarget: false },
      { text: 'ser', isTarget: false },
      { text: 'neófito', isTarget: false, punctuationAfter: ',' },
      { text: 'sino', isTarget: false },
      { text: 'buen', isTarget: false },
      { text: 'testimonio', isTarget: true, punctuationAfter: ',' },
      { text: 'lleno', isTarget: false },
      { text: 'de', isTarget: false },
      { text: 'sabiduría', isTarget: true, punctuationAfter: ',' },
      { text: 'vida', isTarget: false },
      { text: 'irreprensible', isTarget: true },
      { text: 'y', isTarget: false },
      { text: 'espíritu', isTarget: false },
      { text: 'hospedador', isTarget: true, punctuationAfter: '.' },
    ],
    explanation:
      'Hechos 6:3 exige buen testimonio y sabiduría (además de ser llenos del Espíritu Santo), y 1 Timoteo 3:2 pide que el líder sea irreprensible y hospedador. Por el contrario, la riqueza, la popularidad o ser neófito no califican para el liderazgo.',
  },
  {
    id: 6,
    type: QuestionType.FILL_IN_THE_BLANK,
    chapter: 'Capítulo 2 · El diácono y la elección de obispos',
    typeLabel: 'Completar con Opciones',
    questionText:
      'Selecciona la opción correcta en cada espacio para completar las enseñanzas sobre la elección de obispos en 1 Timoteo 3:1–7.',
    instruction: 'Elige una opción sugerida en cada menú para eliminar cualquier ambigüedad.',
    image: liderazgoImg,
    imageCaption: 'Llamado divino, madurez espiritual y gobierno familiar',
    points: 5,
    fillBlanksTemplate:
      'En el Nuevo Testamento, el término obispo equivale al anciano o {{0}}. El requisito primordial es el llamado divino, expresado en el verbo griego {{1}} («anhelar ardientemente y buscarlo»). Además, no debe ser un {{2}}, para evitar que caiga en soberbia y en la condenación del diablo.',
    fillBlanksGroups: [
      {
        id: '0',
        options: ['pastor', 'archidiácono', 'sacerdote levítico', 'evangelista itinerante'],
        correctAnswer: 'pastor',
      },
      {
        id: '1',
        options: ['orégo', 'konis', 'cursus', 'diabólicos'],
        correctAnswer: 'orégo',
      },
      {
        id: '2',
        options: ['neófito', 'extranjero', 'anciano de edad', 'artesano'],
        correctAnswer: 'neófito',
      },
    ],
    explanation:
      'Hechos 20:17, 28 muestra que obispo, anciano y pastor designan al mismo oficio. El verbo orégo describe el anhelo ardiente suscitado por Dios, y el requisito «no un neófito» protege al recién convertido de la soberbia.',
  },
  {
    id: 7,
    type: QuestionType.DRAG_AND_DROP,
    chapter: 'Capítulo 2 · El diácono y la elección de obispos',
    typeLabel: 'Emparejar Conceptos',
    questionText:
      'Citando a Juan Calvino («Institución», Libro IV, Cap. IV), los bienes eclesiásticos son «patrimonio de los pobres» y se dividían en 4 partes canónicas. Empareja cada porción con su destino.',
    instruction: 'Asocia cada parte de la renta eclesiástica con su finalidad histórica.',
    image: mayordomiaImg,
    imageCaption: 'Distribución fiel de los recursos eclesiásticos según Calvino',
    points: 5,
    dragItems: [
      { id: 'c1', text: 'Primera parte' },
      { id: 'c2', text: 'Segunda parte' },
      { id: 'c3', text: 'Tercera parte' },
      { id: 'c4', text: 'Cuarta parte' },
    ],
    dropTargets: [
      { id: 't1', text: 'Sostenimiento digno de los ministros de la Palabra.' },
      { id: 't2', text: 'Asistencia regular a los pobres de la congregación.' },
      { id: 't3', text: 'Reparación y mantenimiento de los edificios e iglesias.' },
      { id: 't4', text: 'Ayuda a los extranjeros y a los pobres accidentales.' },
    ],
    correctMapping: {
      t1: 'c1',
      t2: 'c2',
      t3: 'c3',
      t4: 'c4',
    },
    explanation:
      'Calvino recuerda la distribución canónica de los bienes de la iglesia en cuatro porciones equilibradas: ministros, pobres, reparación de templos y atención a extranjeros o necesidades imprevistas.',
  },

  // =========================================================================
  // CAPÍTULO 3 — EL MINISTERIO DEL DIÁCONO Y LA DIACONISA
  // =========================================================================
  {
    id: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapter: 'Capítulo 3 · El diácono y la diaconisa',
    typeLabel: 'Opción Múltiple',
    questionText:
      'Según la exégesis del capítulo 3 sobre 1 Timoteo 3:13, ¿qué significa que quienes ejercen bien el diaconado «ganan para sí un grado honroso y mucha confianza en la fe»?',
    instruction: 'Selecciona la interpretación bíblica correcta expuesta en el libro.',
    image: liderazgoImg,
    imageCaption: 'Fidelidad en el servicio que produce estima espiritual',
    points: 5,
    options: [
      {
        id: 'a',
        text: 'Que el diaconado es un peldaño obligatorio de entrenamiento para ascender después al oficio de pastor.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Que obtienen un puesto vitalicio e inamovible con derecho a predicar regularmente desde el púlpito.',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Que alcanzan un paso de crecimiento espiritual y estima moral ante Dios y la iglesia, sin que implique un ascenso al pastorado ni requisito de enseñar.',
        isCorrect: true,
      },
      {
        id: 'd',
        text: 'Que reciben exención de toda evaluación anual por parte de los ancianos de la congregación.',
        isCorrect: false,
      },
    ],
    explanation:
      'El autor aclara que «grado honroso» alude a una posición de madurez espiritual y legítima estima ganada por el buen servicio, no a una carrera clerical hacia el pastorado. Además, «apto para enseñar» es requisito del obispo, no del diácono.',
  },
  {
    id: 9,
    type: QuestionType.FILL_IN_THE_BLANK,
    chapter: 'Capítulo 3 · El diácono y la diaconisa',
    typeLabel: 'Completar con Opciones',
    questionText:
      'Completa los principios bíblicos e históricos del capítulo 3 sobre la evaluación diaconal y el ministerio de las diaconisas.',
    instruction: 'Elige la palabra exacta en cada espacio usando las opciones sugeridas.',
    image: liderazgoImg,
    imageCaption: 'Prueba de carácter y servicio femenino en la iglesia primitiva',
    points: 5,
    fillBlanksTemplate:
      'Debido a que 1 Timoteo 3:10 ordena que los diáconos sean sometidos a prueba primero y que el cargo no es un pedestal vitalicio, el autor recomienda realizar una {{0}}. Respecto a las diaconisas, la única mujer nombrada con ese título en el Nuevo Testamento es {{1}} (Romanos 16:1–2), y 1 Timoteo 3:11 exige que sean honestas, sobrias, fieles en todo y no {{2}}.',
    fillBlanksGroups: [
      {
        id: '0',
        options: ['evaluación anual', 'elección vitalicia', 'auditoría civil', 'ordenación secreta'],
        correctAnswer: 'evaluación anual',
      },
      {
        id: '1',
        options: ['Febe', 'Lidia', 'Priscila', 'Dorcas'],
        correctAnswer: 'Febe',
      },
      {
        id: '2',
        options: ['calumniadoras', 'predicadoras', 'comerciantes', 'extranjeras'],
        correctAnswer: 'calumniadoras',
      },
    ],
    explanation:
      'El autor recomienda una evaluación anual (y reconocer como «diácono de honor» a quien ya no puede ejercer por salud). Febe de Cencrea es la única diaconisa nombrada explícitamente en las Escrituras, y 1 Timoteo 3:11 prohíbe ser calumniadoras (del griego diabólous).',
  },

  // =========================================================================
  // CAPÍTULO 4 — LA ESPOSA DEL DIÁCONO Y LA DEL OBISPO
  // =========================================================================
  {
    id: 10,
    type: QuestionType.DRAG_THE_WORDS,
    chapter: 'Capítulo 4 · La esposa del diácono y del obispo',
    typeLabel: 'Arrastrar Palabras',
    questionText:
      'Completa los cuatro consejos prácticos del acrónimo SOPA que el autor ofrece a la esposa cuando su marido sufre maltrato o críticas injustas en la iglesia.',
    instruction: 'Ubica las 4 acciones correctas en su orden correspondiente.',
    image: visitacionImg,
    imageCaption: 'Prudencia, unidad y respaldo mutuo en el hogar ministerial',
    points: 5,
    dragWordsTemplate:
      'Cuando el esposo es herido en el ministerio, su esposa debe: primero {{0}} al marido antes de salir a defenderlo; segundo, {{1}} antes de hablar para evitar la parcialidad; tercero, {{2}} y combatir diligentemente por la unidad (Ef. 4:3); y cuarto, {{3}} al esposo en situaciones o visitas que demandan prudencia.',
    dragWordsBank: [
      'Sanar',
      'Orar',
      'Perdonar',
      'Acompañar',
      'Confrontar',
      'Renunciar',
    ],
    dragWordsCorrect: {
      '0': 'Sanar',
      '1': 'Orar',
      '2': 'Perdonar',
      '3': 'Acompañar',
    },
    explanation:
      'El acrónimo SOPA resume la sabiduría pastoral del capítulo 4: Sanar primero el corazón del esposo, Orar antes de hablar, Perdonar luchando por la unidad (spoudájontes) y Acompañar al cónyuge en entornos que exigen prudencia.',
  },
  {
    id: 11,
    type: QuestionType.MULTIPLE_CHOICE,
    chapter: 'Capítulo 4 · La esposa del diácono y del obispo',
    typeLabel: 'Opción Múltiple',
    questionText:
      'En el capítulo 4 («Dos mujeres sin salarios»), ¿cuál es el ministerio primordial de la esposa del diácono y cuál advierte el autor que es el camino más eficaz de Satanás para tentar a un siervo de Dios?',
    instruction: 'Selecciona la respuesta correcta.',
    image: visitacionImg,
    imageCaption: 'Respaldo discreto y vigilancia espiritual en el ministerio',
    points: 5,
    options: [
      {
        id: 'a',
        text: 'Dirigir obligatoriamente todos los ministerios de damas; Satanás tienta sobre todo mediante la falta de recursos económicos.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Ministrar primordialmente a su propio esposo (respaldándolo y confortándolo); Satanás tienta con mayor eficacia dentro del ejercicio mismo de las virtudes cristianas.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Mantenerse completamente ajena a la vida de la iglesia; Satanás tienta únicamente fuera del servicio cristiano.',
        isCorrect: false,
      },
      {
        id: 'd',
        text: 'Supervisar las finanzas de las diaconisas; Satanás tienta principalmente a través del cansancio físico.',
        isCorrect: false,
      },
    ],
    explanation:
      'Humberto Pérez defiende que la congregación debe amar y estimar a estas «dos mujeres sin salarios» en vez de exigirles cargas injustas; su primer ministerio es hacia su esposo. Advierte además que Satanás suele tentar al siervo precisamente en medio del ejercicio de sus virtudes (ej. visitando a solas a personas vulnerables).',
  },

  // =========================================================================
  // CAPÍTULO 5 — VISITACIÓN DE FAMILIAS
  // =========================================================================
  {
    id: 12,
    type: QuestionType.SORT_PARAGRAPHS,
    chapter: 'Capítulo 5 · Visitación de familias',
    typeLabel: 'Ordenar Párrafos',
    questionText:
      'Ordena secuencialmente las 4 etapas de una visitación pastoral y diaconal eficaz (Antes, Durante y Después de la visita), conforme a las pautas del capítulo 5.',
    instruction: 'Arrastra las tarjetas o usa las flechas ↑ ↓ para colocarlas del 1 (primero) al 4 (último).',
    image: visitacionImg,
    imageCaption: 'Visitación hogareña: tomar el pulso espiritual de la congregación',
    points: 5,
    paragraphs: [
      {
        id: 'p3',
        title: 'Palabra, escucha atenta y oración final',
        text: 'Leer un pasaje bíblico breve sin dar un sermón, conversar evitando preguntas de «sí o no» (y sin preguntar si les gustó el sermón), no discutir y concluir con oración.',
        correctOrder: 2,
      },
      {
        id: 'p1',
        title: 'Preparación previa y cita concertada',
        text: 'Educar a la congregación sobre el propósito de las visitas, planear en equipo, orar por el hogar y concertar la cita con anticipación.',
        correctOrder: 0,
      },
      {
        id: 'p4',
        title: 'Evaluación posterior e intercesión',
        text: 'Después de retirarse, meditar con sobriedad en lo observado, evaluar necesidades reales, confesar cualquier error cometido y continuar orando por la familia.',
        correctOrder: 3,
      },
      {
        id: 'p2',
        title: 'Llegada respetuosa e integración familiar',
        text: 'Presentarse representando al Señor, esperar la invitación cordial para pasar y sentarse, y saludar e incluir activamente a los niños del hogar.',
        correctOrder: 1,
      },
    ],
    explanation:
      'Una visitación fructífera sigue un orden pastoral claro: (1) educar, planear, orar y concertar cita; (2) llegar con respeto incluyendo a los niños; (3) leer la Escritura sin sermonear, escuchar bien y orar al cerrar; y (4) evaluar y seguir intercediendo después.',
  },
  {
    id: 13,
    type: QuestionType.MULTIPLE_CHOICE,
    chapter: 'Capítulo 5 · Visitación de familias',
    typeLabel: 'Opción Múltiple',
    questionText:
      'En la visitación a hermanos pudientes (Stgo. 5:1–6) y a hermanos que sufren (Stgo. 5:7–11), ¿qué principios fundamentales enseña el capítulo 5?',
    instruction: 'Selecciona la respuesta que recoge con precisión ambos escenarios.',
    image: visitacionImg,
    imageCaption: 'Santificación frente a la riqueza y consuelo bíblico ante el dolor',
    points: 5,
    options: [
      {
        id: 'a',
        text: 'Aceptar toda donación sin indagar su origen para financiar obras sociales, y asegurar al doliente que el creyente fiel nunca debe sufrir.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Condenar toda riqueza como pecado en sí misma, y distraer al que sufre con bromas para que olvide su prueba.',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Buscar la santificación rechazando ofrendas de ganancias deshonestas (que contaminan todas las ofrendas), y consolar al que sufre recordándole el fin del Señor y Su carácter misericordioso y compasivo.',
        isCorrect: true,
      },
      {
        id: 'd',
        text: 'Tratar a la iglesia como un banco de inversiones con los pudientes, y dejar solos a los dolientes hasta que pase la crisis.',
        isCorrect: false,
      },
    ],
    explanation:
      'Santiago no condena la riqueza sino el pecado de los ricos; la meta de toda visita es la santificación y nunca deben aceptarse ganancias deshonestas (Mal. 1:13). Al visitar al que sufre, el consuelo descansa en la Providencia: el sufrimiento tiene un fin divino y Dios es muy misericordioso y compasivo.',
  },

  // =========================================================================
  // CAPÍTULO 6 — VISITANDO A ENFERMOS, OFENDIDOS Y APARTADOS
  // =========================================================================
  {
    id: 14,
    type: QuestionType.FILL_IN_THE_BLANK,
    chapter: 'Capítulo 6 · Enfermos, ofendidos y apartados',
    typeLabel: 'Completar con Opciones',
    questionText:
      'Completa las directrices prácticas del capítulo 6 sobre la visitación a los enfermos a la luz de Santiago 5:13–15.',
    instruction: 'Selecciona la opción correcta en cada espacio desplegable.',
    image: visitacionImg,
    imageCaption: 'Oración de fe, prudencia médica y esperanza eterna',
    points: 5,
    fillBlanksTemplate:
      'Ante el creyente afligido o enfermo, la consigna bíblica no es distraerlo ni divertirlo, sino {{0}} con él para ejercitar la fe. La enfermedad nos recuerda tres grandes avisos: que somos peregrinos, que hemos sido bendecidos y que somos {{1}}. Además, al llamar a los ancianos, el diácono no sustituye al médico ni debe actuar como un {{2}} recetando medicinas por su cuenta.',
    fillBlanksGroups: [
      {
        id: '0',
        options: ['orar', 'organizar fiestas', 'debatir doctrina', 'exigir promesas'],
        correctAnswer: 'orar',
      },
      {
        id: '1',
        options: ['mortales', 'autosuficientes', 'inmunes al dolor', 'jueces'],
        correctAnswer: 'mortales',
      },
      {
        id: '2',
        options: ['remediero', 'intercesor', 'testigo', 'consejero espiritual'],
        correctAnswer: 'remediero',
      },
    ],
    explanation:
      'El autor titula su sección «Orar, no divertir» (Stgo. 5:13; Prov. 25:20), enumera los tres avisos de la enfermedad (peregrinos, bendecidos, mortales) y advierte con firmeza que el diácono no debe usurpar al médico ni comportarse como un «remediero».',
  },
  {
    id: 15,
    type: QuestionType.SORT_PARAGRAPHS,
    chapter: 'Capítulo 6 · Enfermos, ofendidos y apartados',
    typeLabel: 'Ordenar Párrafos',
    questionText:
      'Ordena correctamente los 4 pasos bíblicos de «El proceso del perdón» y la reconciliación expuestos en Mateo 18:15–17 y analizados en el capítulo 6.',
    instruction: 'Coloca los pasos en su secuencia bíblica exacta del 1 al 4.',
    image: visitacionImg,
    imageCaption: 'Reconciliación redentora según Mateo 18:15–17',
    points: 5,
    paragraphs: [
      {
        id: 'f3',
        title: 'Tercer paso · Informar a la iglesia',
        text: 'Si tampoco escucha a los testigos, se comunica el asunto a la iglesia para que toda la congregación ore y exhorte al arrepentimiento.',
        correctOrder: 2,
      },
      {
        id: 'f4',
        title: 'Cuarto paso · Disciplina de separación',
        text: 'Si persiste impenitente y no oye a la iglesia, se le separa («tenle por gentil y publicano») con el deseo final de su restauración.',
        correctOrder: 3,
      },
      {
        id: 'f1',
        title: 'Primer paso · Acercamiento privado',
        text: 'El hermano ofendido va a solas al ofensor con espíritu misionero y humildad, buscando ganarlo para Cristo y restaurar la comunión.',
        correctOrder: 0,
      },
      {
        id: 'f2',
        title: 'Segundo paso · Acompañamiento de testigos',
        text: 'Si el ofensor no escucha en privado, se vuelve acompañado de uno o dos testigos (como un diácono o anciano) para procurar la paz.',
        correctOrder: 1,
      },
    ],
    explanation:
      'Mateo 18:15–17 establece una progresión redentora y ordenada: (1) diálogo a solas, (2) intervención con uno o dos testigos, (3) comunicación a la iglesia y (4) separación disciplinaria solo ante la impenitencia persistente.',
  },
  {
    id: 16,
    type: QuestionType.MARK_THE_WORDS,
    chapter: 'Capítulo 6 · Enfermos, ofendidos y apartados',
    typeLabel: 'Marcar Palabras',
    questionText:
      'Marca las 4 palabras clave que resumen el enfoque del capítulo 6 para restaurar a los ofendidos y rescatar a los hermanos apartados (Santiago 5:16, 19–20).',
    instruction: 'Haz clic exactamente sobre las 4 palabras teológicas clave dentro del párrafo.',
    image: visitacionImg,
    imageCaption: 'Restauración con humildad, preparación doctrinal y amor a la verdad',
    points: 5,
    markWordsPromptHint: 'Marca exactamente 4 palabras clave',
    markWordsTokens: [
      { text: 'Para', isTarget: false },
      { text: 'sanar', isTarget: false },
      { text: 'heridas', isTarget: false },
      { text: 'se', isTarget: false },
      { text: 'necesita', isTarget: false },
      { text: 'vencer', isTarget: false },
      { text: 'el', isTarget: false },
      { text: 'orgullo', isTarget: false },
      { text: 'con', isTarget: false },
      { text: 'humildad', isTarget: true },
      { text: 'y', isTarget: false },
      { text: 'buscar', isTarget: false },
      { text: 'la', isTarget: false },
      { text: 'reconciliación', isTarget: true, punctuationAfter: ';' },
      { text: 'y', isTarget: false },
      { text: 'al', isTarget: false },
      { text: 'rescatar', isTarget: false },
      { text: 'al', isTarget: false },
      { text: 'apartado', isTarget: false },
      { text: 'se', isTarget: false },
      { text: 'requiere', isTarget: false },
      { text: 'preparación', isTarget: false },
      { text: 'doctrinal', isTarget: true },
      { text: 'para', isTarget: false },
      { text: 'hacerlo', isTarget: false },
      { text: 'volver', isTarget: false },
      { text: 'a', isTarget: false },
      { text: 'la', isTarget: false },
      { text: 'verdad', isTarget: true, punctuationAfter: '.' },
    ],
    explanation:
      'El autor enseña que la falta de humildad es el mayor obstáculo para confesar ofensas y alcanzar la reconciliación. Con los apartados, se necesita preparación doctrinal para no contaminarse, y la meta no es solo que regresen al culto, sino que vuelvan a la verdad.',
  },

  // =========================================================================
  // CAPÍTULO 7 — MINISTERIO A EXTRANJEROS, NIÑOS Y ANCIANOS
  // =========================================================================
  {
    id: 17,
    type: QuestionType.DRAG_AND_DROP,
    chapter: 'Capítulo 7 · Extranjeros, niños y ancianos',
    typeLabel: 'Emparejar Conceptos',
    questionText:
      'Empareja cada grupo vulnerable tratado en el capítulo 7 con la estrategia compasiva y bíblica que el autor recomienda para el ministerio diaconal.',
    instruction: 'Arrastra o asigna cada grupo hacia la acción ministerial correspondiente.',
    image: compasionImg,
    imageCaption: 'Compasión práctica hacia extranjeros, familias, niños y ancianos',
    points: 5,
    dragItems: [
      { id: 'v1', text: 'Extranjeros («náufragos»)' },
      { id: 'v2', text: 'Niños (Efesios 6:1–4)' },
      { id: 'v3', text: 'Ancianos de la iglesia' },
      { id: 'v4', text: 'Pastores envejecidos' },
    ],
    dropTargets: [
      {
        id: 't1',
        text: 'Ofrecer clases de idioma, buzón de empleos, fondo de emergencia como regalo (no préstamo riesgoso) y sepultura digna.',
      },
      {
        id: 't2',
        text: 'Incluir siempre a sus padres fortaleciendo el matrimonio y protegerlos frente a las tres «A»: Abandono, Abuso y Aborto.',
      },
      {
        id: 't3',
        text: 'Practicar compasión como «Ayuda + Acción», integrándolos activamente a servir en visitación, consejería y consulta.',
      },
      {
        id: 't4',
        text: 'Establecer con gratitud y previsión un plan organizado de jubilación digna tras sus años de servicio fiel.',
      },
    ],
    correctMapping: {
      t1: 'v1',
      t2: 'v2',
      t3: 'v3',
      t4: 'v4',
    },
    explanation:
      'El capítulo 7 traduce la compasión bíblica en medidas concretas: hospitalidad integral para el extranjero, protección y discipulado infantil junto a sus padres, integración activa de los ancianos («Ayuda + Acción») y jubilación digna para pastores mayores.',
  },

  // =========================================================================
  // CAPÍTULO 8 — SOSTENIMIENTO ECONÓMICO Y PRESUPUESTO
  // =========================================================================
  {
    id: 18,
    type: QuestionType.MULTIPLE_CHOICE,
    chapter: 'Capítulo 8 · Sostenimiento económico y presupuesto',
    typeLabel: 'Opción Múltiple',
    questionText:
      'Conforme al capítulo 8, ¿qué partida debe ocupar el primer lugar en el presupuesto de la iglesia local y cuál identifica el autor como la causa profunda de las crisis financieras en una congregación?',
    instruction: 'Selecciona la única respuesta correcta.',
    image: mayordomiaImg,
    imageCaption: 'Prioridades bíblicas en la administración del presupuesto',
    points: 5,
    options: [
      {
        id: 'a',
        text: 'La construcción de templos; la causa de la crisis económica es únicamente la recesión nacional.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'El sostenimiento económico digno del pastor u obrero; la causa profunda de la escasez es la «anemia espiritual» (solucionada hablando del Señor, profundizando la fe y evangelizando).',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Los préstamos bancarios para campañas masivas; la causa es hablar demasiado poco sobre dinero desde el púlpito.',
        isCorrect: false,
      },
      {
        id: 'd',
        text: 'La creación de negocios comerciales de la iglesia; la causa es la falta de cuotas obligatorias.',
        isCorrect: false,
      },
    ],
    explanation:
      'Apoyado en Mt. 10:10, 1 Cor. 9:14 y 1 Tim. 5:18, el autor coloca el sostén del obrero en el primer lugar del presupuesto. Asimismo, afirma que «la anemia espiritual es la causa de la económica», proponiendo hablar del Señor, profundizar la vida cristiana y evangelizar.',
  },
  {
    id: 19,
    type: QuestionType.DRAG_THE_WORDS,
    chapter: 'Capítulo 8 · Sostenimiento económico y presupuesto',
    typeLabel: 'Arrastrar Palabras',
    questionText:
      'Completa las verdades bíblicas sobre la mayordomía financiera en Filipenses 4:10–23 y Mateo 17:24–27 arrastrando o seleccionando las palabras adecuadas.',
    instruction: 'Coloca cada palabra del banco en el espacio correcto.',
    image: mayordomiaImg,
    imageCaption: 'Sensibilidad diaconal, generosidad por amor y soberanía de Cristo',
    points: 5,
    dragWordsTemplate:
      'Dado que muchos pastores fieles evitan quejarse de sus carencias, los diáconos deben ser sensibles a su {{0}}. Según Filipenses 4, la motivación más noble y loable para sostener la obra es el {{1}}. Finalmente, el milagro de la moneda en la boca del pez (Mateo 17:24–27) recuerda a todo tesorero la {{2}} de Cristo sobre las finanzas de Su iglesia.',
    dragWordsBank: [
      'silencio',
      'amor',
      'omnisciencia',
      'orgullo',
      'endeudamiento',
    ],
    dragWordsCorrect: {
      '0': 'silencio',
      '1': 'amor',
      '2': 'omnisciencia',
    },
    explanation:
      'Los pastores suelen callar sus necesidades; por ello el diácono atento percibe su silencio. El amor es la razón loable para dar (fruto en la cuenta y olor fragante a Dios), y Mateo 17:24–27 enseña prudencia financiera bajo la omnisciencia del Señor.',
  },

  // =========================================================================
  // PREGUNTA 20 — MINI-ENSAYO INTEGRADO (MÁX. 500 CARACTERES)
  // =========================================================================
  {
    id: 20,
    type: QuestionType.OPEN_ENDED,
    chapter: 'Síntesis · Capítulos 1 al 8',
    typeLabel: 'Mini-Ensayo Reflexivo',
    questionText:
      'Redacta una reflexión ministerial breve (máximo 500 caracteres) explicando cuál es la esencia bíblica del ministerio de la diaconía y cómo debe ejercerse en la iglesia local.',
    instruction:
      'Para evitar ambigüedad en la evaluación automática, procura integrar de forma natural los 4 ejes teológicos de la rúbrica visible abajo (mínimo 80 caracteres, máximo 500).',
    image: heroBannerImg,
    imageCaption: 'Síntesis teológica y pastoral: el corazón de la diaconía',
    points: 5,
    minLength: 80,
    maxLength: 500,
    rubricCriteria: [
      {
        id: 'r1',
        label: 'Esencia de servicio humilde (diakonía)',
        description:
          'Explica que el diácono es un siervo llamado a servir siguiendo el ejemplo de Jesucristo.',
        keywords: [
          'siervo',
          'servir',
          'servicio',
          'diakonia',
          'diaconia',
          'humild',
          'cristo',
          'jesus',
          'mesa',
          'mesas',
        ],
      },
      {
        id: 'r2',
        label: 'Colaboración y unidad con el pastor/obispo',
        description:
          'Señala el respaldo al pastor/anciano como eslabón de unión, evitando buscar poder o jerarquía.',
        keywords: [
          'pastor',
          'obispo',
          'anciano',
          'eslabon',
          'colabora',
          'apoy',
          'unidad',
          'jerarquia',
          'predica',
          'apostol',
          'respald',
        ],
      },
      {
        id: 'r3',
        label: 'Compasión práctica hacia los necesitados',
        description:
          'Incluye el cuidado concreto a pobres, enfermos, familias, extranjeros, niños o ancianos.',
        keywords: [
          'pobre',
          'necesitad',
          'compasion',
          'enferm',
          'familia',
          'visitacion',
          'visitar',
          'extranjer',
          'anciano',
          'nino',
          'viuda',
          'ayuda',
          'caridad',
          'amor',
          'dolor',
          'sufre',
        ],
      },
      {
        id: 'r4',
        label: 'Carácter íntegro y fidelidad espiritual',
        description:
          'Destaca el buen testimonio, la sabiduría, la llenura del Espíritu, la fe o la limpia conciencia.',
        keywords: [
          'testimonio',
          'espiritu',
          'sabiduria',
          'integridad',
          'caracter',
          'conciencia',
          'fe',
          'honest',
          'irreprensible',
          'santidad',
          'doctrina',
          'fiel',
          'oracion',
          'orar',
        ],
      },
    ],
    modelAnswer:
      'El ministerio de la diaconía consiste en servir humildemente a la manera de Cristo, no en ocupar una jerarquía. El diácono actúa con buen testimonio, sabiduría y limpia conciencia, colaborando en unidad con el pastor como eslabón de unión para liberar la predicación de la Palabra. Su labor se expresa en compasión práctica: visitar familias, orar por los enfermos, cuidar a los pobres, extranjeros, niños y ancianos, y administrar con fidelidad los recursos de la iglesia.',
    explanation:
      'Esta respuesta integradora resume los ocho capítulos de Humberto Pérez: un servicio humilde arraigado en Cristo, ejercido con carácter íntegro, en armonía con el liderazgo pastoral y volcado a la compasión concreta por toda la congregación.',
  },
];
