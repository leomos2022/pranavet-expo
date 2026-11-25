/**
 * PranaVet · Contenido VISIBLE para el tutor
 * ===========================================
 * Texto literal del documento de Ángela (Editado.docx), organizado por especie.
 * - Aquí NO van instrucciones editoriales (esas viven en PranaVet_Textos.ts →
 *   notas_implementacion y en comentarios de código).
 * - Solo se reorganiza y se adapta la palabra "perro/gato" al perfil activo;
 *   no se cambia la información.
 */

import type { Especie } from '../utils/etapaVida';

type PorEspecie<T> = Record<Especie, T>;

/* =========================================================================
 * SALUD PREVENTIVA
 * ========================================================================= */

export const SALUD = {
  intro: 'La salud y el bienestar de los animales y las personas están estrechamente relacionados.',
  etapaVida: 'La identificación del momento biológico es importante para el manejo y la detección oportuna de enfermedades.',

  vacunacion: {
    general: 'La vacunación es muy útil en la prevención y control de muchas enfermedades cuando forma parte de una estrategia integrada.',
    titulo: 'Vacunas esenciales requeridas',
    porEspecie: {
      canino: {
        intro: 'Todos los perros deben recibir vacunación en cualquier circunstancia y ubicación geográfica pues los protege de enfermedades graves y potencialmente mortales.',
        prevencion: 'Aún si tu perrito está vacunado minimiza su exposición a otros perros o entornos que puedan enfrentarlo a agentes infecciosos.',
        factores: null as string[] | null,
        factoresCierre: null as string | null,
        vacunas: [
          { codigo: 'CDV/M', nombre: 'Moquillo' },
          { codigo: 'CAV/HA2', nombre: 'Hepatitis infecciosa canina' },
          { codigo: 'CPV-2/P', nombre: 'Parvovirus' },
          { codigo: 'Pi', nombre: 'Parainfluenza' },
          { codigo: 'R', nombre: 'Rabia' },
          { codigo: 'L', nombre: 'Leptospira' },
          { codigo: 'Bordetella/KC', nombre: 'Traqueobronquitis infecciosa (tos de las perreras)' },
        ],
      },
      felino: {
        intro: 'La duración de la protección ofrecida por cada vacuna depende de varios aspectos.',
        prevencion: 'Aún si tu gato está vacunado minimiza su exposición a otros gatos o entornos que puedan enfrentarlo a agentes infecciosos.',
        factores: [
          'La edad',
          'El riesgo de exposición a la enfermedad',
          'Transmisión de la enfermedad al hombre',
          'Reacción alérgica a corto plazo',
          'Aparición de tumor (sarcoma) en la zona de inyección',
          'Su estado de salud',
        ],
        factoresCierre: 'Son los aspectos que el médico veterinario contempla para establecer su plan de vacunación.',
        vacunas: [
          { codigo: 'FCV/C', nombre: 'Calicivirus felino' },
          { codigo: 'FVR/FHV-1/R', nombre: 'Herpesvirus felino / Rinotraqueítis' },
          { codigo: 'FPV/P', nombre: 'Panleucopenia felina' },
          { codigo: 'R', nombre: 'Rabia' },
          { codigo: 'FeLV', nombre: 'Leucemia felina' },
        ],
      },
    } as PorEspecie<{
      intro: string; prevencion: string; factores: string[] | null; factoresCierre: string | null;
      vacunas: { codigo: string; nombre: string }[];
    }>,
  },

  desparasitacion: {
    intro: {
      canino: 'Mantén tu perro protegido durante todo el año interna (parásitos intestinales) y externamente (pulgas y garrapatas).',
      felino: 'Mantén tu gato protegido durante todo el año interna (parásitos intestinales) y externamente (pulgas y garrapatas).',
    } as PorEspecie<string>,
    interna: {
      texto: 'La recolección meticulosa regular de las heces reduce la contaminación ambiental con las formas infecciosas contribuyendo al control de parásitos intestinales.',
      importanciaTitulo: 'Importancia de la desparasitación periódica',
      importancia: [
        'Los huevos (forma infecciosa) zoonóticos (que se originan en los animales y se transmiten a las personas) se liberan irregularmente en las heces. Algunas larvas pueden penetrar la piel humana en el contacto accidental con heces.',
        'Las tenias no siempre son detectadas en las pruebas de materia fecal.',
      ],
      toxicidad: {
        canino: 'Algunos desparasitantes son tóxicos según peso, edad de vida, raza y condición médica.',
        felino: 'Algunos desparasitantes son tóxicos según peso, edad de vida y condición médica por lo cual no deben usarse indiscriminadamente en tu gato.',
      } as PorEspecie<string>,
    },
    externa: {
      texto: {
        canino: 'Además de la prevención con productos es importante aspirar y lavar regularmente las zonas que tu perrito frecuenta.',
        felino: 'Además de la prevención con productos es importante aspirar y lavar regularmente las zonas que tu gatito frecuenta.',
      } as PorEspecie<string>,
    },
  },

  saludOral: {
    recordatorio: 'Recordatorio cada 24 horas de cepillado dental.',
    estadistica: {
      canino: { pct: 80, texto: 'El 80% de los perros de 2 años tienen algún tipo de enfermedad periodontal.' },
      felino: { pct: 70, texto: 'El 70% de los gatos de 2 años tienen algún tipo de enfermedad periodontal mostrando pocos o ningún signo.' },
    } as PorEspecie<{ pct: number; texto: string }>,
    profilaxisTitulo: 'La limpieza dental / Profilaxis',
    profilaxis: {
      canino: [
        'En perros las razas pequeñas tienen mayor riesgo de enfermedad periodontal.',
        'Es requerida según el estado de la encía, no de la presencia de cálculo en los dientes.',
        'Es ineficaz y puede llegar a ser perjudicial si no se hace bajo anestesia general.',
      ],
      felino: [
        'Es requerida según el estado de la encía, no de la presencia de cálculo en los dientes.',
        'Es ineficaz y puede llegar a ser perjudicial si no se hace bajo anestesia general.',
      ],
    } as PorEspecie<string[]>,
  },

  historia: {
    titulo: 'Historia Clínica',
    descripcion: 'Registro de diagnósticos, tratamientos y controles médicos.',
  },
};

/* =========================================================================
 * BIENESTAR FÍSICO
 * ========================================================================= */

export const BIENESTAR = {
  definicion: 'Estado físico y mental de un animal en relación con las condiciones en las que vive y muere.',
  objetivo: 'El objetivo es minimizar el riesgo que existe de no satisfacer las necesidades naturales.',
  causas: 'Por: la reducción en el espacio de vivienda, aumento del tiempo que pasan solos y cría irresponsable que genera mayor densidad poblacional e incremento de defectos genéticos.',
};

export const FISICO = {
  condicionCorporal: [
    { valor: 2, rango: '2 o menor', descripcion: 'Mala condición corporal', color: '#DC2626' },
    { valor: 3, rango: '3', descripcion: 'Ideal', color: '#059669' },
    { valor: 4, rango: '4', descripcion: 'Sobrepeso (dependiendo del animal)', color: '#D97706' },
    { valor: 5, rango: '5', descripcion: 'Obesidad', color: '#DC2626' },
  ],

  perdidaPeso: {
    descripcion: 'Desequilibrio entre la ingestión, absorción y el uso de los nutrientes.',
    monitorizacion: 'Debe ser monitorizada e investigada a profundidad pues se asocia a:',
    causas: [
      { titulo: 'La dieta', detalle: 'Malnutrición, mala calidad, cantidad insuficiente, ambiental (competencia, acceso limitado, estrés).' },
      { titulo: 'Enfermedad', detalle: '' },
    ],
  },

  obesidad: {
    descripcion: 'Desequilibrio entre el exceso de energía ingerida y la consumida.',
    datos: [
      'Es el trastorno nutricional más común en caninos, felinos y humanos.',
      'Se ha observado en el 30-40 % y hasta en la mitad de los animales de compañía en países desarrollados.',
      'Su frecuencia de presentación ha aumentado en los últimos 30 años en las tres especies.',
      'Las intervenciones en el estilo de vida son exitosas en cuanto a la pérdida de peso, pero el mayor desafío es mantenerlo a largo plazo.',
      'La administración de premios extra y restos de comida es uno de los factores más importantes en la aparición de sobrepeso.',
    ],
    especie: {
      canino: 'El vínculo humano animal es un aspecto poderoso en la estrategia para el manejo exitoso de la obesidad en los perros y sus cuidadores por la motivación que generan al realizar la actividad física conjuntamente.',
      felino: 'El aumento de la actividad resultado del enriquecimiento ambiental y del ejercicio puede inducir la pérdida de peso aún sin restricción calórica.',
    } as PorEspecie<string>,
  },

  nutricion: {
    canino: {
      titulo: 'Nutrición canina',
      puntos: [
        'Evitar la sobre alimentación ayuda a reducir la "huella de carbono" derivada de los alimentos para animales de compañía.',
        'Obedeciendo a su instinto natural originado de la caza de presas grandes en manada, los perros suelen ingerir cantidades abundantes de comida en el menor tiempo posible por lo cual; un acceso accidental a alimento ilimitado puede terminar en un cuadro potencialmente mortal.',
        'Es preferible dar 1 o 2 comidas con una cantidad controlada.',
        'Son poco selectivos pero los alimentos nuevos pueden ser parte del enriquecimiento ambiental.',
      ],
      proteina: 'Los perros adultos requieren alimentos con un nivel de proteína mínimo del 18% en base a materia seca. Algunas razas de perros con predisposición a enfermedad cardiaca necesitan Taurina.',
    },
    felino: {
      titulo: 'Nutrición felina',
      puntos: [
        'Obedeciendo a su instinto natural de cazador solitario de presas pequeñas, los gatos suelen consumir 15-20 raciones pequeñas de alimento, sobre todo al anochecer.',
        'Si el gato ingiere la cantidad de alimento que le mantiene en un buen peso para su condición particular (etapa de vida, actividad física, patologías etc) puede mantenerlo siempre a disposición.',
        'Los gatos son muy selectivos (más en condiciones de estrés), pero los alimentos nuevos pueden ser parte del enriquecimiento ambiental. Prefieren los alimentos húmedos, semihúmedos y los aromas procedentes de origen animal.',
      ],
      proteina: 'Requieren alimentos con un nivel de proteína mínimo del 26% en base a materia seca. Taurina y Niacina.',
    },
  } as PorEspecie<{ titulo: string; puntos: string[]; proteina: string }>,

  tiposAlimento: [
    { nombre: 'Alimento crudo', icon: 'nutrition-outline', comentario: 'Pueden representar un alto riesgo de exposición para los propietarios. Y no son recomendados por una muy alta mayoría de médicos veterinarios por la amplia variedad de agentes infecciosos que se han encontrado en los estudios realizados con ellos.' },
    { nombre: 'Comercial / seco / concentrado', icon: 'cube-outline', comentario: 'Secos (menos del 14% de humedad), semihúmedos (entre el 14 y el 60%) y húmedos (al menos el 60%) se consideran desde el punto de vista nutricional satisfactorios cuando son equilibrados, apetecibles, de fácil digestión, seguros y superan las pruebas de calidad de las organizaciones de investigación nutricional. Están optimizados según especie, raza, edad y estado fisiológico. Según el fabricante contienen todos los nutrientes que tu compañero de vida necesita. Son fáciles de almacenar, tienen una larga vida útil. Son la forma más práctica de alimentación. Tienen fórmulas según etapa de vida, raza o afección médica. Tienen la recomendación de alimentación según el peso.' },
    { nombre: 'Elaborado en casa / casero', icon: 'home-outline', comentario: 'Permite una alimentación variada, con ingredientes naturales seleccionados por el propietario que no contiene aditivos, conservantes ni potenciadores de sabor. Permite a los propietarios expresar su deseo de una mejor relación con sus animales de compañía. Sin embargo, el 17% de los propietarios menciona que las dietas son elaboradas a partir de fuentes de internet, por lo cual algunas no son equilibradas ni nutricionalmente adecuadas para suplir las necesidades de mantenimiento de los adultos. La proporción de Calcio y Fósforo, así como de vitaminas A y E están por debajo de las recomendaciones nutricionales. Son susceptibles a contaminación fúngica y bacteriana a temperatura ambiente pocas horas si no se refrigera.' },
    { nombre: 'Alimento vegetariano', icon: 'leaf-outline', comentario: 'Tiene un menor riesgo de enfermedad cardiovascular y de obesidad, mejora el aspecto de la piel y el pelaje y los signos de artritis. Pero como desventajas presentan deficiencia de vitamina B12, nivel bajo de Hierro, significativamente más bajos de ácido fólico y alcalinización de la orina.' },
  ] as const,

  anorexia: {
    intro: 'El estrés ambiental en perros y gatos puede producir entre otros comportamientos como respuesta bajo o nulo consumo de alimento.',
    canino: ['Se debe intentar resolver el estado de ansiedad o estrés.'],
    felino: [
      'Un conflicto con un miembro de la familia o con otro gato, la competencia por el territorio, el cambio de entorno, la introducción de un alimento nuevo o la presencia de enfermedad pueden generar el rechazo del alimento.',
      'Cuando es de origen ambiental si después de identificar y eliminar la causa no se logra la alimentación voluntaria es necesario buscar ayuda profesional para que lleve a cabo una alimentación asistida.',
    ],
    alertaFelino: 'Alto riesgo de desarrollo de Lipidosis hepática por ayunos de 3 a 4 días sobre todo en gatos con sobrepeso.',
  },

  agua: {
    canino: {
      puntos: [
        'Nunca restrinja el acceso al agua. Restringir el acceso al agua puede causar deshidratación o alteraciones electrolíticas considerables.',
        'Mantenga bebedero limpio con agua fresca y si hay más animales en casa mantenga varios en distintos puntos.',
      ],
      formula: '40 - 60 ml por kg de peso al día',
    },
    felino: {
      puntos: [
        'La mayor parte del agua consumida proviene del alimento, pues de manera natural su consumo de agua es limitado. Por lo cual la alimentación exclusiva con alimento seco los predispone a problemas urológicos como la cistitis idiopática felina.',
      ],
      formula: '120 ml por cada 2,3 kg de peso',
    },
  } as PorEspecie<{ puntos: string[]; formula: string }>,

  actividad: {
    canino: [
      'El ejercicio, las salidas y el acceso a diferentes estímulos son formas de enriquecimiento ambiental.',
      'El ejercicio actúa como medicamento que se puede emplear en la prevención primaria y secundaria de casi todas las enfermedades crónicas.',
      'Los perros deberían ser llevados de paseo varias veces al día para prevenir el sobrepeso y los problemas de agresividad.',
      'Los juguetes dispensadores de comida con cantidades controladas (restadas de la ración diaria) actúan como entretenimiento al fomentar la curiosidad natural.',
    ],
    felino: [
      'El ejercicio, las salidas (solo si son a un ambiente controlado, es decir seguro) y el acceso a diferentes estímulos son formas de enriquecimiento ambiental.',
      'El enriquecimiento ambiental a partir de las torres, rascadores y un lugar para esconderse; así como con cualquier estructura que proporcione un ambiente más estimulante es vital para la prevención del sobrepeso.',
      'En el gato la estimulación y el ejercicio físico requieren actividades lúdicas con el cuidador o juegos que simulen la caza de objetos, nunca de partes del cuerpo.',
    ],
  } as PorEspecie<string[]>,

  descanso: [
    'El espacio de descanso debe brindar protección, comodidad y tranquilidad.',
    'Las características genéticas (tamaño, tipo de pelaje, temperamento), las experiencias de vida de cada animal y de su tutor determinan para el caso en particular el tiempo y la forma en que debe brindárseles.',
    'Si tu animal de compañía es único en casa requiere mayor contacto humano.',
    'Si es muy joven, viejo o está enfermo requiere mayor tiempo de descanso.',
  ],
};

/* =========================================================================
 * BIENESTAR MENTAL
 * ========================================================================= */

export const MENTAL = {
  intro: [
    'Los animales han sido reconocidos como seres sintientes, capaces de experimentar estados emocionales positivos o negativos.',
    'Su valoración se centra en la identificación de emociones positivas y negativas.',
  ],

  estadoMental: {
    // Texto dirigido al tutor (sin la instrucción de diseño).
    intro: 'PranaVet presentará y registrará periódicamente conductas asociadas a un estado mental inapropiado para sugerir mejorar este componente de su salud. Si tu compañero de vida presenta con frecuencia una de ellas, tócala.',
    conductas: [
      { label: 'Miedo', icon: 'sad-outline' },
      { label: 'Agresividad', icon: 'flash-outline' },
      { label: 'Lamido o mordisqueo excesivo de las patas', icon: 'hand-left-outline' },
      { label: 'Hiperactividad / Impulsividad', icon: 'speedometer-outline' },
      { label: 'Persecución de la cola', icon: 'sync-outline' },
      { label: 'Aburrimiento / Desinterés por el medio', icon: 'bed-outline' },
      { label: 'Temor a algún sonido', icon: 'volume-high-outline' },
      { label: 'Ladrido excesivo', icon: 'megaphone-outline' },
      { label: 'Miedo a los extraños', icon: 'people-outline' },
    ] as const,
    umbral: 5,
    alerta: '5 o más de 9 conductas: se sugiere intervención para mejorar el estado mental de tu compañero de vida.',
  },

  comportamientoNatural: {
    canino: [
      'Estar con individuos de su especie',
      'Esparcimiento al aire libre con correa',
      'Esparcimiento al aire libre sin correa',
      'Acceso a elementos para jugar / juguetes',
    ],
    felino: [
      'Espacio para ocultarse',
      'Esparcimiento al aire libre (según individuo) con y sin correa',
      'Elementos para rasguñar',
      'Perseguir (señalador láser)',
      'Jugar',
      'Estructura para trepar (gimnasio)',
    ],
  } as PorEspecie<string[]>,

  incentivos: {
    canino: ['Ofrecer alimento distinto (galletas, alimento húmedo)', 'Acariciarlo', 'Hablarle'],
    felino: ['Ofrecer alimento distinto (galletas, alimento húmedo)', 'Acariciarlo', 'Hablarle', 'Baño de sol'],
  } as PorEspecie<string[]>,

  comunicacionCanina: [
    { nivel: 'Señales tempranas de miedo, ansiedad y estrés', color: '#D97706', bg: '#FEF3C7', items: ['Bostezar, parpadear, lamerse la nariz en exceso', 'Apartar la cabeza, evitar el contacto visual', 'Girar el cuerpo o alejarse'] },
    { nivel: 'Señales de escalada', color: '#EA580C', bg: '#FFEDD5', items: ['Retroceder lentamente, orejas echadas hacia atrás', 'Permanecer agachado con la cola entre las patas', 'Tumbarse con una pata levantada'] },
    { nivel: 'Señales de alerta críticas', color: '#DC2626', bg: '#FEE2E2', items: ['Cuerpo rígido, mirada fija', 'Gruñir', 'Morder al aire', 'Morder'] },
  ],

  comportamientoCanino: {
    leccionesIntro: 'Para ser un buen conciudadano un perro debe aprender estas lecciones básicas:',
    lecciones: [
      { label: 'Caminar con correa', icon: 'walk-outline' },
      { label: 'Sentarse', icon: 'arrow-down-circle-outline' },
      { label: 'Esperar', icon: 'hand-left-outline' },
      { label: 'Venir', icon: 'return-down-back-outline' },
      { label: 'Echarse', icon: 'bed-outline' },
    ],
    leccionesNota: 'Las lecciones no deben impartirse en el mismo lugar ni en el mismo momento del juego.',
    grunir: 'Nunca regañe al perro por gruñir; es su forma sutil de mostrar incomodidad y necesidad de espacio. Es una advertencia clara. De no existir, daría como resultado una mordedura.',
    ninosIntro: 'Los accidentes por mordedura son más comunes en niños menores de 7 años. Enseña a los niños a:',
    ninos: [
      'Tener cuidado con perros que no conocen.',
      'Pedir autorización a quien los conoce para tocarlos.',
      'No tocarlos cuando están comiendo, descansando o con un juguete.',
      'Extenderles la mano antes de acariciarlos para no asustarlos.',
      'Nunca acercar su cara a la de ellos.',
    ],
  },

  problemasCanino: {
    intro: 'Los comportamientos de tu perrito se consideran un problema si resultan peligrosos para ti o alguien más. Requieren atención especial y muchas veces necesitas ayuda para sobrellevarlos.',
    enriquecimiento: 'El enriquecimiento ambiental es clave para controlar problemas de comportamiento como el exceso de conducta exploratoria o el estrés por falta de estímulos.',
    estudiosIntro: 'Estudios recientes muestran que:',
    estudios: [
      'Son la principal causa de abandono.',
      'Pueden afectar la salud de sus tutores (disminuyendo las interacciones sociales, aumentando el estrés, la irritabilidad, la frustración, la carga del cuidador o generando síntomas de depresión y ansiedad).',
    ],
    analiza: 'Analiza qué está sucediendo en el entorno.',
    frecuentes: [
      'Agresividad (gruñir, lanzar mordiscos o morder) con otros perros',
      'Miedo (a los ruidos) y ansiedad',
      'Incontinencia urinaria o fecal en la casa',
      'Por separación (destrucción de objetos y/o vocalización excesiva al quedarse solos)',
    ],
    tips: [
      'Disminuye la dependencia de tu perro frente a ti.',
      'Elimina el castigo por los comportamientos relacionados.',
      'Proporciona actividades para cuando se quede solo.',
      'Exponlo a breves periodos de separación, inicialmente segundos (sales y vuelves a entrar); al ingresar celébrale. Aumenta gradualmente el periodo hasta alcanzar el requerido sin que se repita el comportamiento problema.',
      'Los juguetes huecos que se rellenan con alimento pueden desviar un eventual exceso de conducta exploratoria (algunas veces destructiva).',
      'Se pueden dejar varios juguetes por toda la casa para mantenerlos entretenidos cuando el cuidador está fuera.',
    ],
  },

  comunicacionFelina: {
    intro: 'El ronroneo y el maullido son su forma de comunicación vocal que acompañan con comunicación postural, en el sentido de alejarse cuando perciben amenaza en algo o alguien o de acortar la distancia con el estímulo.',
    posturas: [
      { estado: 'Sumisión', icon: 'arrow-down-outline', color: '#6B7280', texto: 'Si está agachado y con las orejas aplastadas contra la cabeza, muestra sumisión. Es menos común que en los caninos.' },
      { estado: 'Saludando', icon: 'heart-outline', color: '#059669', texto: 'Si camina hacia el estímulo con la cola en alto y frotando su cuerpo desde la nariz y cabeza hasta la cola, está saludando.' },
      { estado: 'Juego o cortejo', icon: 'happy-outline', color: '#2563EB', texto: 'Si quiere jugar o cortejar rodará sobre su espalda.' },
      { estado: 'Amenaza', icon: 'eye-outline', color: '#EA580C', texto: 'Si se acerca con la mirada fija, los bigotes, las orejas y el cuerpo dirigidos hacia delante, las pupilas contraídas, la cola apunta hacia el suelo y se mueve lentamente, está amenazando y necesitando aumentar la distancia o que se detenga el estímulo.' },
      { estado: 'Miedo', icon: 'sad-outline', color: '#7C3AED', texto: 'Si está agachado, escondido queriendo parecer más pequeño, con las pupilas dilatadas y las orejas hacia atrás, está asustado.' },
      { estado: 'Defensiva — "Halloween"', icon: 'warning-outline', color: '#DC2626', texto: 'Si está a la defensiva adopta la postura de "Halloween" arqueando el cuerpo, erizándose por completo, estirando la boca y los bigotes hacia atrás mostrando los dientes, arrugando la nariz y vocalizando, presentando el cuerpo de forma lateral, manteniendo la cabeza mirando el estímulo indeseado y la cola en posición de U invertida.' },
    ],
    colaIntro: 'La cola comunica mucho.',
    cola: [
      { signo: 'Da latigazos', significado: 'Irritación', color: '#EA580C' },
      { signo: 'Vertical y erizada', significado: 'Amenaza ofensiva', color: '#DC2626' },
      { signo: 'Arqueada sobre la espalda o en U invertida', significado: 'Amenaza defensiva', color: '#B91C1C' },
      { signo: 'Debajo del cuerpo', significado: 'Miedo', color: '#7C3AED' },
      { signo: 'Vertical sin piloerección (sin erizar el pelo)', significado: 'Saludando', color: '#059669' },
    ],
  },

  problemasFelino: {
    titulo: 'Eliminación inadecuada',
    descripcion: 'Es el problema de comportamiento más reportado.',
    urgente: 'Se debe abordar inmediatamente o se convertirá en hábito. Si hay más de un gato, identificar cuál es.',
    causas: [
      { nombre: 'Aversión a la caja', icon: 'cube-outline', detalle: 'La caja en sí, la arena o la ubicación, o todos. Suelen eliminar en diferentes superficies y eventualmente en la caja.' },
      { nombre: 'Preferencia', icon: 'layers-outline', detalle: 'Algunos sencillamente prefieren superficies blandas por lo cual eligen siempre estas y no lo hacen en las que son duras como el suelo. Si no hay preferencia de superficie puede ser la ubicación de la arenera lo que le moleste. Algunos solo rocían pequeñas cantidades de orina para marcar, incluso si están castrados en el caso de los machos (10%) y esterilizadas en el de las hembras (5%). Este comportamiento es más común si hay varios gatos en casa o por gatos cerca de ella.' },
      { nombre: 'Frustración', icon: 'thunderstorm-outline', detalle: 'Dieta restrictiva, falta de juego.' },
      { nombre: 'Objetos nuevos', icon: 'bag-add-outline', detalle: 'Presencia de objetos nuevos (tapetes, muebles).' },
    ],
    pasosIntro: 'Para identificar la causa:',
    pasos: [
      'Cambia la arena según la superficie de su preferencia, pon un trozo de alfombra por ejemplo para que acuda a la caja. En caso de que prefiera superficie lisa puedes poner un pedazo de baldosa y poca arena.',
      'Mueve la arena de ubicación poco a poco hasta encontrar el lugar de su preferencia. Algunos prefieren una arenera descubierta para poder huir si hay más animales que les intimiden.',
      'Algunos se niegan a usar la caja si está sucia así sea mínimamente, y eliminan junto a la arenera.',
      'Cambiar de arena debe hacerse de manera gradual.',
      'El tipo de caja influye, los bordes de las que tienen tapa mantienen los olores. Es ideal proporcionar una más al número de gatos para disminuir la competencia.',
      'Los objetos orinados deben lavarse a profundidad. Aplicar productos para enmascarar el olor no sirve. Evite vinagre y amoniaco. Los neutralizadores de olor solo sirven si apenas está iniciando el marcaje o selección de esa zona.',
      'Intercambia la zona que estaba sucia con un área limpia en la cual ponerle el agua y el alimento. Convertir la zona que estaba ensuciando en zona de juego y dejar allí juguetes puede ayudar.',
      'Limita el acceso al lugar que está ensuciando con objetos o cerrando la puerta.',
      'De ser posible, encuéntralo en el momento en el que va a empezar a orinar/defecar donde no deseas y haz algún ruido que le desagrade pero no lo asuste, para que lo asocie con ese momento.',
    ],
    nota: 'Otras formas de reprender al gato generan ansiedad y empeoran el problema.',
  },
};

/* =========================================================================
 * COMUNIDAD
 * ========================================================================= */

export const COMUNIDAD = {
  beneficios: [
    { icon: 'heart-outline', texto: 'Los animales de compañía enriquecen la vida de sus propietarios de muchas maneras como aumentar la actividad física, disminuir la presión arterial y los riesgos de enfermedades cardiacas.' },
    { icon: 'happy-outline', texto: 'Su tenencia se ha asociado a beneficios psicológicos, como mayor autoestima en los niños, menor riesgo de depresión y mayor compromiso y cohesión social.' },
    { icon: 'fitness-outline', texto: 'El vínculo del perro y su cuidador es un aspecto poderoso en la estrategia de manejo exitoso de la obesidad.' },
  ],
  fechas: [
    { evento: 'Día internacional del perro', fecha: '21 de julio', especie: 'canino' as Especie },
    { evento: 'Día internacional del gato', fecha: '8 de agosto', especie: 'felino' as Especie },
  ],
  preguntas: [
    '¿Es tu primera vez como tutor de un animal de compañía?',
    '¿Cuál es tu recuerdo más lindo con tu animal de compañía?',
    '¿Qué es lo que más te gusta de tu compañero de vida?',
    'Si ya lo has sido, ¿qué ha sido lo mejor de serlo?',
  ],
  intereses: [
    'Interacción entre usuarios por intereses comunes relacionados con sus animales',
    'Socialización de animales',
  ],
};

/** Palabras por especie para no repetir "perro/gato". */
export const PALABRAS: PorEspecie<{ singular: string; diminutivo: string; nombreComun: string }> = {
  canino: { singular: 'perro', diminutivo: 'perrito', nombreComun: 'Canino' },
  felino: { singular: 'gato', diminutivo: 'gatito', nombreComun: 'Felino' },
};
