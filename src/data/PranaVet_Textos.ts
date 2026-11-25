/**
 * PranaVet · Textos estructurados de la app
 * -------------------------------------------
 * Fuente: Editado.docx de Ángela Beltrán + Mauricio
 * Fecha de extracción: 2026-11-21
 * Versión: 1.0
 *
 * Estructura:
 *   - onboarding: Páginas 1-8 del flujo de registro
 *   - salud_preventiva: Vacunación, desparasitación, salud oral, historia clínica
 *   - bienestar_fisico: Peso, condición corporal, nutrición, agua, ejercicio, descanso
 *   - bienestar_mental: Estado mental, comunicación, comportamiento (canino y felino)
 *   - comunidad: Hermandad "Compañeros de vida"
 *
 * Uso en componentes:
 *   import { PRANAVET_TEXTOS } from '../data/PranaVet_Textos';
 *   const intro = PRANAVET_TEXTOS.salud_preventiva.intro.descripcion;
 *
 * Notas de implementación:
 *   Cada sección tiene un campo "notas_implementacion" con instrucciones
 *   editoriales de Ángela que el equipo de desarrollo debe respetar pero
 *   que NO deben mostrarse al tutor en la app.
 */

export const PRANAVET_TEXTOS = {
  _meta: {
    version: "1.0",
    fecha_extraccion: "2026-11-21",
    fuente: "Editado.docx (Ángela Beltrán + Mauricio)",
    descripcion: "Textos estructurados por sección/pantalla para la app PranaVet. Los textos en 'texto' son para el tutor; las 'notas_implementacion' son instrucciones de Ángela para el equipo de desarrollo.",
    total_secciones: 5,
    pilares_app: [
      "Salud Preventiva",
      "Bienestar Físico",
      "Bienestar Mental",
      "Comunidad"
    ]
  },
  onboarding: {
    pagina_1_inicio: {
      titulo_seccion: "Página de inicio",
      slogan_opciones: [
        "Tu entorno digital de Salud y Bienestar Animal",
        "Salud y Bienestar para tus animales de compañía"
      ],
      subtitulo_actual: "Salud y bienestar animal",
      notas_implementacion: "Logo Prana con pajaritos OK (primer logo). En el letrero que dice 'salud y Bienestar Animal' cambiar por una de las dos opciones de slogan. Ángela pide opinión a Leonardo sobre cuál usar."
    },
    pagina_2_hero: {
      titulo_seccion: "Segunda página",
      descripcion_visual: "El perrito y el gato de siempre",
      subtitulo: "Un entorno digital de salud preventiva para tu compañero de vida.",
      boton_primario: "comenzar",
      boton_secundario: "ya tengo cuenta",
      notas_implementacion: "Como está actualmente."
    },
    pagina_3_bienvenida: {
      titulo_seccion: "Tercera página",
      descripcion: "Como está actualmente, pantalla 'Bienvenida…'",
      notas_implementacion: "Mantener como está."
    },
    pagina_4_perfil_tutor: {
      titulo_seccion: "Cuarta página",
      descripcion: "Pantalla 'Perfil tutor' como está actualmente.",
      notas_implementacion: "Mantener como está."
    },
    pagina_5_eleccion_especie: {
      titulo_seccion: "Quinta página",
      titulo_pantalla: "Bienvenida",
      encabezado: "Elige la especie",
      sub_encabezado: "Según especie canino se abriría",
      boton_continuar: "Continuar con el registro",
      canino: {
        nombre_comun: "Canino doméstico",
        nombre_cientifico: "Canis familiaris",
        descripcion_corta: "El animal de compañía más popular en el mundo.",
        beneficios: "Su presencia en tu vida favorece tu socialización, actividad física y salud cardiaca.",
        historia: "Amados profundamente por los antiguos egipcios, quienes los momificaban, enterraban en las tumbas familiares y les guardaba un tiempo de luto en el cual los miembros de la familia se afeitaban todo el cuerpo, incluida la cabeza, como señal de dolor por su partida."
      },
      felino: {
        nombre_comun: "Felino doméstico",
        nombre_cientifico: "Felis catus",
        amuleto: "Considerados por muchos amuleto de protección y buena suerte.",
        beneficios: "Además de alejar a los roedores, su compañía se ha asociado en investigaciones científicas a múltiples beneficios emocionales y físicos en las personas.",
        naturaleza: "A pesar de haber sido domesticados, conservan su naturaleza de cazadores siendo ágiles y veloces. Gracias a su cola y prodigioso sentido auditivo tienen un equilibrio admirable. En la noche su visión es mejor.",
        historia: "Amados profundamente por los antiguos egipcios, quienes los momificaban, enterraban en las tumbas familiares y les guardaba un tiempo de luto en el cual los miembros de la familia se afeitaban las cejas, como señal de dolor por su partida."
      },
      notas_implementacion: "Esta página debe ser la 'Bienvenida' (no la 5ª del flujo actual). Ángela aclara que falta una página creada para el gato doméstico (similar a la del perro)."
    },
    pagina_6_datos_companero: {
      titulo_seccion: "Sexta página",
      descripcion: "Pantalla 'Datos del compañero de vida' como está actualmente.",
      notas_implementacion: "Mantener como está."
    },
    pagina_7_datos_medicos: {
      titulo_seccion: "Séptima página",
      descripcion: "Pantalla 'Datos médicos'. Después de estado reproductivo, agregar casillas para: fecha y tipo de última vacunación (el sticker contiene los códigos), y fecha y tipo de última desparasitación interna y externa para poder hacer las recomendaciones.",
      etapa_de_vida_intro: "La identificación del momento biológico es importante para el manejo y la detección oportuna de enfermedades.",
      etapa_de_vida_canino: {
        descripcion: "La tabla es para que puedas calcularle a cada perro la etapa de vida y para programar controles de salud a lo largo de la vida."
      },
      etapa_de_vida_felino: {
        descripcion: "Etapa de vida del gato (tabla pendiente de Ángela)."
      },
      vacunacion_caninos: {
        intro: "Todos los perros deben recibir vacunación en cualquier circunstancia y ubicación geográfica pues los protege de enfermedades graves y potencialmente mortales.",
        prevencion: "Aún si tu perrito está vacunado minimiza su exposición a otros perros o entornos que puedan enfrentarlo a agentes infecciosos.",
        titulo_seccion_vacunas: "Vacunas esenciales requeridas",
        vacunas: [
          {
            codigo: "CDV/M",
            especie: "canino"
          },
          {
            codigo: "CAV/HA2",
            especie: "canino"
          },
          {
            codigo: "CPV-2/P",
            especie: "canino"
          },
          {
            codigo: "Pi",
            especie: "canino"
          },
          {
            codigo: "R",
            especie: "canino"
          },
          {
            codigo: "L",
            especie: "canino"
          },
          {
            codigo: "Bordetella/KC",
            especie: "canino"
          }
        ]
      },
      vacunacion_felinos: {
        intro: "La duración de la protección ofrecida por cada vacuna depende de la edad, el riesgo de exposición a la enfermedad, transmisión de la enfermedad al hombre, reacción alérgica a corto plazo, aparición de tumor (sarcoma) en la zona de inyección y su estado de salud. Estos son los aspectos que el médico veterinario contempla para establecer su plan de vacunación.",
        prevencion: "Aún si tu gato está vacunado minimiza su exposición a otros gatos o entornos que puedan enfrentarlo a agentes infecciosos.",
        vacunas: [
          {
            codigo: "FCV/C",
            especie: "felino"
          },
          {
            codigo: "FVR/FHV-1/R",
            especie: "felino"
          },
          {
            codigo: "FPV/P",
            especie: "felino"
          },
          {
            codigo: "R",
            especie: "felino"
          },
          {
            codigo: "FeLV",
            especie: "felino"
          }
        ]
      },
      notas_implementacion: "Cambiar el título 'Vacunas esenciales aplicadas' por 'Vacunas esenciales requeridas' porque hasta esta pantalla no hemos preguntado fecha y tipo de vacuna. Quitar el cuadro superior de felinos: que solo salga el de la especie seleccionada. Ángela quiere que el gato aparezca pequeño y se pueda involucrar en el texto igual que el perro (para no repetir 'perro/gato' tantas veces)."
    },
    pagina_8_listo: {
      titulo_seccion: "Página 8",
      titulo_pantalla: "¡{nombre_compañero} está listo!",
      descripcion: "Aparecen las predisposiciones raciales detectadas, el plan vacunal y para cada enfermedad abajo donde dice 'aplicada' sería la fecha en la cual según registro debe revacunar. Lo mismo para desparasitación interna y externa, porque ese sería el plan generado según etapa de vida.",
      notas_implementacion: "Reemplazar {nombre_compañero} con el nombre real. En 'Mis compañeros de vida' solo debe aparecer 'mi compañero de vida' (singular). Borrar el módulo '/borrar de bienestar'. Página 'Salud del compañero' creada."
    }
  },
  salud_preventiva: {
    intro: {
      titulo: "Salud Preventiva",
      descripcion: "La salud y el bienestar de los animales y las personas están estrechamente relacionados.",
      notas_implementacion: "Como está actualmente con 'lo de prevenir'."
    },
    vacunacion: {
      titulo: "Vacunación",
      intro_general: "La vacunación es muy útil en la prevención y control de muchas enfermedades cuando forma parte de una estrategia integrada de salud preventiva.",
      caninos: {
        intro: "Todos los perros deben recibir vacunación en cualquier circunstancia y ubicación geográfica pues los protege de enfermedades graves y potencialmente mortales.",
        prevencion: "Aún si tu perrito está vacunado minimiza su exposición a otros perros o entornos que puedan enfrentarlo a agentes infecciosos.",
        titulo_vacunas: "Vacunas esenciales requeridas",
        vacunas: [
          {
            codigo: "CDV/M",
            descripcion: "Moquillo"
          },
          {
            codigo: "CAV/HA2",
            descripcion: "Hepatitis infecciosa canina"
          },
          {
            codigo: "CPV-2/P",
            descripcion: "Parvovirus"
          },
          {
            codigo: "Pi",
            descripcion: "Parainfluenza"
          },
          {
            codigo: "R",
            descripcion: "Rabia"
          },
          {
            codigo: "L",
            descripcion: "Leptospira"
          },
          {
            codigo: "Bordetella/KC",
            descripcion: "Traqueobronquitis infecciosa (tos de las perreras)"
          }
        ]
      },
      felinos: {
        intro: "La duración de la protección ofrecida por cada vacuna depende de la edad, el riesgo de exposición a la enfermedad, transmisión al hombre, reacción alérgica a corto plazo, aparición de tumor (sarcoma) en la zona de inyección y su estado de salud. Estos son los aspectos que el médico veterinario contempla para establecer su plan de vacunación.",
        prevencion: "Aún si tu gato está vacunado minimiza su exposición a otros gatos o entornos que puedan enfrentarlo a agentes infecciosos.",
        vacunas: [
          {
            codigo: "FCV/C",
            descripcion: "Calicivirus felino"
          },
          {
            codigo: "FVR/FHV-1/R",
            descripcion: "Herpesvirus felino / Rinotraqueítis"
          },
          {
            codigo: "FPV/P",
            descripcion: "Panleucopenia felina"
          },
          {
            codigo: "R",
            descripcion: "Rabia"
          },
          {
            codigo: "FeLV",
            descripcion: "Leucemia felina"
          }
        ]
      },
      registro_foto: "Foto certificado de vacunación (scan opcional)",
      notas_implementacion: "Al entrar a 'Vacunación' como está todo, pero quitar el cuadro superior de felinos: solo debe salir el cuadro de la especie seleccionada. Cambiar 'Vacunas esenciales aplicadas' por 'Vacunas esenciales requeridas'."
    },
    desparasitacion: {
      titulo: "Desparasitación",
      intro: "Mantén tu compañero de vida protegido durante todo el año, interna (parásitos intestinales) y externamente (pulgas y garrapatas).",
      interna: {
        titulo: "Desparasitación interna",
        texto: "La recolección meticulosa regular de las heces reduce la contaminación ambiental con las formas infecciosas contribuyendo al control de parásitos intestinales.",
        importancia: {
          titulo: "Importancia de la desparasitación periódica",
          texto: "Los huevos (forma infecciosa) zoonóticos (que se originan en los animales y se transmiten a las personas) se liberan irregularmente en las heces. Algunas larvas pueden penetrar la piel humana en el contacto accidental con heces."
        },
        tenias_nota: "Las tenías (parásitos redondos) no siempre son detectadas en las pruebas de materia fecal.",
        perros_nota: "Algunos desparasitantes son tóxicos según peso, edad de vida, raza y condición médica.",
        gatos_nota: "Algunos desparasitantes son tóxicos según peso, edad de vida y condición médica por lo cual no deben usarse indiscriminadamente.",
        frecuencia_cachorros_gatitos: "Para cachorros/gatitos alerta desde las dos semanas de vida y cada 2 semanas hasta los 2 meses, luego mensualmente hasta los 6 y posteriormente cada 3 meses.",
        frecuencia_adultos: "Para adultos, adulto mayor y geriátrico cada 3 meses.",
        tabla_registro: {
          columnas: [
            "Fecha",
            "Desparasitante intestinal",
            "Fecha de segunda dosis / Observaciones"
          ],
          nota: "Tabla para llevar historial de aplicaciones"
        },
        base_datos_productos: "Tenemos que hacer base de datos de productos en el mercado desparasitante: Nombre Comercial, Principio activo, Espectro y vigencia."
      },
      externa: {
        titulo: "Desparasitación externa",
        texto: "Además de la prevención con productos es importante aspirar y lavar regularmente las zonas que tu compañero de vida frecuenta para reducir la carga ambiental y el riesgo de infestación.",
        tabla_registro: {
          columnas: [
            "Fecha",
            "Desparasitante externo",
            "Eficiente para pulgas / pulgas y garrapatas"
          ],
          nota: "Tabla para llevar historial de aplicaciones"
        },
        base_datos_productos: "Tenemos que hacer base de datos de productos en el mercado anti pulgas, garrapatas y mosquitos: Nombre Comercial, Principio activo, Espectro y vigencia. (Ejemplo: Simparica, vigencia 35 días)."
      },
      notas_implementacion: "Ángela pide que el texto introductorio aparezca ANTES de las secciones interna y externa. Para ambas desparasitaciones, el tutor debe registrar (en tabla para llevar historial): fecha última aplicación y producto, para emitir la fecha de siguiente aplicación."
    },
    salud_oral: {
      titulo: "Salud oral",
      intro: "Salud oral sería igual para perro y gato. Recordatorio cada 24 horas de cepillado dental (opción de activar la alerta).",
      frecuencia_cepillado: "Cada 24 horas (alerta activable)",
      profilaxis_intro: "La limpieza dental / Profilaxis: en perros las razas pequeñas tienen mayor riesgo de enfermedad periodontal.",
      profilaxis_requisito: "Es requerida según el estado de la encía, no de la presencia de cálculo en los dientes.",
      profilaxis_anestesia: "Es ineficaz y puede llegar a ser perjudicial si no se hace bajo anestesia general.",
      perros_estadistica: "El 80% de los perros de 2 años tienen algún tipo de enfermedad periodontal.",
      gatos_estadistica: "El 70% de los gatos de 2 años tienen algún tipo de enfermedad periodontal mostrando pocos o ningún signo.",
      tabla_registro: {
        caninos: "Tabla para registro de fecha de limpieza dental (perros)",
        felinos: "Tabla para registro de fecha de limpieza dental (gatos)"
      },
      frecuencia_recomendada: "En el cuadro de frecuencia recomendada aparecería mejor solo el siguiente texto. La frecuencia es lo que les vamos a enviar de alerta pero es para calcular, no para que lo lean.",
      notas_implementacion: "Los dos cuadros de última aplicación y próxima perfecto, y el aviso en amarillo también. Ángela quiere que la frecuencia sea interna (para cálculo) y no visible al tutor como texto de lectura."
    },
    historia_clinica: {
      titulo_anterior: "Consulta",
      titulo_nuevo: "Historia Clínica",
      descripcion: "Registro de diagnósticos, tratamientos, controles médicos.",
      opcion_nube: "Opción de guardar registro en la nube también sería bueno que pudiera tenerse el scan del certificado de vacunación.",
      notas_implementacion: "Renombrar 'Consulta' por 'Historia Clínica'. Agregar opción de scan de certificado de vacunación."
    }
  },
  bienestar_fisico: {
    intro: {
      definicion: "Bienestar: Estado físico y mental de un animal en relación con las condiciones en las que vive y muere.",
      objetivo: "El objetivo es minimizar el riesgo que existe de no satisfacer las necesidades naturales.",
      causas_riesgo: "Por: la reducción en el espacio de vivienda, aumento del tiempo que pasan solos y cría irresponsable que genera mayor densidad poblacional e incremento de defectos genéticos."
    },
    control_peso: {
      titulo: "Control de peso",
      descripcion: "Registro de peso. Sería genial que pudiéramos hacer la curva que se actualice al incluir un peso nuevo a lo largo de la vida, sería muy bacano y práctico.",
      alerta_frecuencia: {
        cachorros_gatitos: "Cada mes. Alerta si el peso del mes anterior es igual o menor.",
        adulto_geriatrico: "Cada 3 meses para detección de cambio."
      },
      notas_implementacion: "Implementar curva de peso que se actualice al registrar nuevo peso."
    },
    condicion_corporal: {
      titulo: "Condición corporal",
      escala: [
        {
          puntuacion: "2 o menor",
          descripcion: "Mala condición corporal"
        },
        {
          puntuacion: "3",
          descripcion: "Ideal"
        },
        {
          puntuacion: "4",
          descripcion: "Sobrepeso (dependiendo del animal)"
        },
        {
          puntuacion: "5",
          descripcion: "Obesidad"
        }
      ],
      notas_implementacion: "A futuro diseñar ilustraciones propias Prana; mientras tanto usar la escala WSAVA."
    },
    perdida_peso: {
      titulo: "Pérdida de peso",
      descripcion: "Desequilibrio entre la ingestión, absorción y el uso de los nutrientes.",
      monitorizacion: "Debe ser monitorizada e investigada a profundidad pues se asocia a:",
      causas: {
        "1_dieta": "Malnutrición, Mala calidad, Cantidad insuficiente, Ambiental (competencia, acceso limitado, estrés)",
        "2_enfermedad": "Enfermedad subyacente"
      },
      notas_implementacion: "A futuro diseñar el perro y el gato Prana flaquitos con cara de aburridos."
    },
    obesidad: {
      titulo: "Obesidad",
      descripcion: "Desequilibrio entre el exceso de energía ingerida y la consumida.",
      es_el_trastorno_mas_comun: "Es el trastorno nutricional más común en caninos, felinos y humanos.",
      estadistica_paises_desarrollados: "Se ha observado en el 30-40 % y hasta en la mitad de los animales de compañía en países desarrollados.",
      tendencia_30_anos: "Su frecuencia de presentación ha aumentado en los últimos 30 años en las tres especies.",
      intervencion_estilo_vida: "Las intervenciones en el estilo de vida son exitosas en cuanto a la pérdida de peso, pero el mayor desafío es mantenerlo.",
      factor_premios: "La administración de premios extra y restos de comida es uno de los factores más importantes en la aparición de sobrepeso.",
      obesidad_canina: "El vínculo humano animal es un aspecto poderoso en la estrategia para el manejo exitoso de la obesidad en los perros y sus cuidadores por la motivación que generan al realizar la actividad física conjuntamente.",
      obesidad_felina: "El aumento de la actividad resultado del enriquecimiento ambiental y del ejercicio puede inducir la pérdida de peso aún cuando la dieta no se restrinja.",
      notas_implementacion: "A futuro diseñar el perro y el gato Prana gorditos con cara de aburridos."
    },
    nutricion_canina: {
      titulo: "Nutrición canina",
      intro: "Evitar la sobre alimentación ayuda a reducir la 'huella de carbono' derivada de los alimentos para animales de compañía.",
      instinto: "Obedeciendo a su instinto natural originado de la caza de presas grandes en manada, los perros suelen ingerir cantidades abundantes de comida en el menor tiempo posible por lo cual; un acceso accidental a alimento ilimitado puede terminar en un cuadro potencialmente mortal.",
      recomendacion: "Es preferible dar 1 o 2 comidas con una cantidad controlada. Los perros adultos requieren alimentos con un nivel de proteína mínimo del 18% en base a materia seca. Algunas razas de perros con predisposición a enfermedad cardiaca necesitan Taurina.",
      selectividad: "Son poco selectivos pero los alimentos nuevos pueden ser parte del enriquecimiento ambiental."
    },
    nutricion_felina: {
      titulo: "Nutrición felina",
      instinto: "Obedeciendo a su instinto natural de cazador solitario de presas pequeñas, los gatos suelen consumir 15-20 raciones pequeñas de alimento, sobre todo al anochecer.",
      cantidad: "Si el gato ingiere la cantidad de alimento que le mantiene en un buen peso para su condición particular (etapa de vida, actividad física, patologías etc) puede mantenerlo siempre a disposición.",
      selectividad: "Los gatos son muy selectivos (más en condiciones de estrés), pero los alimentos nuevos pueden ser parte del enriquecimiento ambiental. Prefieren los alimentos húmedos, semihúmedos y los aromas procedentes de origen animal.",
      comentario_adulto: "Al ser gato adulto se envía este comentario: Requieren alimentos con un nivel de proteína mínimo del 26% en base a materia seca."
    },
    tipo_alimento: {
      titulo: "Tipo de alimento",
      intro: "Igual para canino y felino: ponemos una lista y cuando elijan una opción sería enviar el comentario según la elección.",
      opciones: [
        {
          nombre: "Alimento crudo",
          comentario: "Pueden representar un alto de riesgo de exposición para los propietarios. Y no son recomendados por una muy alta mayoría de médicos veterinarios por la amplia variedad de agentes infecciosos que se han encontrado en los estudios realizado con ellos."
        },
        {
          nombre: "Alimento comercial / seco / equilibrado / concentrado",
          comentario: "Secos (menos del 14% de humedad), semihúmedos (entre el 14 y el 60%) y húmedos (al menos el 60%) se consideran desde el punto de vista nutricional satisfactorios cuando son equilibrados, apetecibles, de fácil digestión, seguros y superan las pruebas de calidad de las organizaciones de investigación nutricional. Están optimizados según especie, raza, edad y estado fisiológico. Según el fabricante contienen todos los nutrientes que tu perro necesita. Son fáciles de almacenar, tienen una larga vida útil. Son la forma más practica de alimentación. Tienen formulas según etapa de vida, raza o afección médica. Tienen la recomendación de alimentación según el peso."
        },
        {
          nombre: "Alimento elaborado en casa / casero",
          comentario: "Permite una alimentación variada, con ingredientes naturales seleccionados por el propietario que no contiene aditivos, conservantes ni potenciadores de sabor. Permite a los propietarios expresar su deseo de una mejor relación con sus animales de compañía. Sin embargo, el 17% de los propietarios menciona que las dietas son elaboradas a partir de fuentes de internet, por lo cual algunas no son equilibradas ni nutricionalmente adecuadas para suplir las necesidades de mantenimiento de los adultos. La proporción de Calcio y Fosforo, así como de vitaminas A y E están por debajo de las recomendaciones nutricionales. Son susceptibles a contaminación fúngica y bacteriana a temperatura ambiente pocas horas si no se refrigera."
        },
        {
          nombre: "Alimento vegetariano",
          comentario: "Tiene un menor riesgo de enfermedad cardiovascular y de obesidad, mejora el aspecto de la piel y el pelaje y los signos de artritis. Pero como desventajas presentan deficiencia de vitamina B12, nivel bajo Hierro, significativamente más bajos de ácido fólico y alcalinización de la orina."
        }
      ]
    },
    anorexia: {
      titulo: "Anorexia",
      intro: "El estrés ambiental en perros y gatos puede producir entre otros comportamientos como respuesta bajo o nulo consumo de alimento.",
      canina: {
        titulo: "Anorexia canina",
        texto: "Se debe intentar resolver el estado de ansiedad o estrés."
      },
      felina: {
        titulo: "Anorexia felina",
        texto: "Un conflicto con un miembro de la familia o con otro gato, la competencia por el territorio, el cambio de entorno, la introducción de un alimento nuevo o la presencia de enfermedad pueden generar el rechazo del alimento.",
        riesgo_lipidosis: "Alto riesgo de desarrollo de Lipidosis hepática por ayunos de 3 a 4 días sobre todo en gatos con sobrepeso.",
        manejo: "Cuando es de origen ambiental si después de identificar y eliminar la causa no se logra la alimentación voluntaria es necesario buscar ayuda profesional para que lleve a cabo una alimentación asistida."
      }
    },
    necesidades_hidricas: {
      titulo: "Necesidades hídricas",
      canino: {
        intro: "Nunca restrinja el acceso al agua. Restringir el acceso al agua puede causar deshidratación o alteraciones electrolíticas.",
        mantenimiento: "Mantenga bebedero limpio con agua fresca y si hay más animales en casa mantenga varios en distintos puntos.",
        calculo: "Calcular agua diaria mediante regla de tres según peso del perro: 40 - 60 ml por kg de peso al día."
      },
      felino: {
        intro: "La mayor parte del agua consumida proviene del alimento, pues de manera natural su consumo de agua es limitado. Por lo cual la alimentación exclusiva con alimento seco los predispone a problemas urológicos como la cistitis idiopática felina.",
        calculo: "Calcular agua diaria mediante regla de tres según peso del gato: 120 ml por cada 2,3 kg de peso."
      }
    },
    actividad_fisica: {
      titulo: "Actividad física",
      canino: {
        intro: "El ejercicio, las salidas y el acceso a diferentes estímulos son formas de enriquecimiento ambiental.",
        como_medicamento: "El ejercicio actúa como medicamento que se puede emplear en la prevención primaria y secundaria de casi todas las enfermedades.",
        recomendacion: "Los perros deberían ser llevados de paseo varias veces al día para prevenir el sobrepeso y los problemas de agresividad.",
        juguetes_dispensadores: "Los juguetes dispensadores de comida con cantidades controladas (restadas de la ración diaria) actúan como entretenimiento al fomentar la curiosidad natural."
      },
      felino: {
        intro: "El ejercicio, las salidas (solo si son a un ambiente controlado, es decir seguro) y el acceso a diferentes estímulos son formas de enriquecimiento ambiental.",
        enriquecimiento: "El enriquecimiento ambiental a partir de las torres, rascadores y un lugar para esconderse; así como con cualquier estructura que proporcione un ambiente más estimulante es vital para la prevención del sobrepeso.",
        juego_cuidador: "En el gato la estimulación y el ejercicio físico requieren actividades lúdicas con el cuidador o juegos que simulen la caza de objetos, nunca de partes del cuerpo."
      }
    },
    lugar_descanso: {
      titulo: "Lugar de descanso",
      intro: "El espacio de descanso debe brindar protección, comodidad y tranquilidad.",
      particularidades: "Las características genéticas (tamaño, tipo de pelaje, temperamento), las experiencias de vida de cada animal y de su tutor determinan para el caso en particular el tiempo y la forma en que debe brindárseles.",
      unico_en_casa: "Si tu animal de compañía es único en casa requiere mayor contacto humano.",
      joven_viejo_enfermo: "Si es muy joven, viejo o está enfermo requiere mayor tiempo de descanso.",
      notas_implementacion: "Igual para perro y gato."
    },
    aseo_higiene: {
      titulo: "Aseo e higiene",
      descripcion: "Sección de aseo e higiene del compañero de vida."
    }
  },
  bienestar_mental: {
    intro: {
      titulo: "Bienestar mental",
      descripcion: "Los animales han sido reconocidos como seres sintientes, capaces de experimentar estados emocionales positivos o negativos.",
      valoracion: "Su valoración se centra en la identificación de emociones positivas y negativas."
    },
    estado_mental: {
      titulo: "Estado mental",
      intro: "Diariamente aparecerá. PranavetApp presentará y registrará periódicamente conductas asociadas a un estado mental inapropiado para sugerir mejorar este componente de su salud. Si tu compañero de vida presenta con frecuencia una de ellas toca su símbolo cuando aparezca.",
      conductas: [
        "Miedo",
        "Agresividad",
        "Lamido o mordisqueo excesivo de las patas",
        "Hiperactividad / Impulsividad",
        "Persecución de la cola",
        "Aburrimiento / Desinterés por el medio",
        "Temor a algún sonido",
        "Ladrido excesivo",
        "Miedo a los extraños"
      ],
      alerta_intervencion: "5 o más de 9 conductas se sugiere intervención para mejorar el estado mental de tu compañero de vida.",
      notas_implementacion: "Implicará el diseño a futuro del perrito Prana teniendo el comportamiento asociado a estado mal estado mental."
    },
    expresion_comportamiento_natural: {
      titulo: "Expresión de comportamiento natural",
      intro_canino: "Diariamente aparecerá como recordatorio aleatorio un comportamiento. Color definido para diferenciar de incentivo.",
      comportamientos_canino: [
        "Estar con individuos de su especie",
        "Esparcimiento al aire libre con correa",
        "Esparcimiento al aire libre sin correa",
        "Acceso a elementos para jugar / juguetes"
      ],
      intro_felino: "Diariamente aparecerá como recordatorio aleatorio un comportamiento. Color definido para diferenciar de incentivo.",
      comportamientos_felino: [
        "Espacio para ocultarse",
        "Esparcimiento al aire libre (según individuo) con y sin correa",
        "Elementos para rasguñar",
        "Perseguir (señalador láser)",
        "Jugar",
        "Estructura para trepar (gimnasio)"
      ],
      notas_implementacion: "Implicará el diseño a futuro del perrito Prana teniendo el comportamiento."
    },
    incentivos: {
      titulo: "Incentivo",
      intro_canino: "Otro color para recordatorio aleatorio.",
      incentivos_canino: [
        "Ofrecer alimento distinto (galletas, alimento húmedo)",
        "Acariciarlo",
        "Hablarle"
      ],
      intro_felino: "Otro color para recordatorio aleatorio.",
      incentivos_felino: [
        "Ofrecer alimento distinto (galletas, alimento húmedo)",
        "Acariciarlo",
        "Hablarle",
        "Baño de sol"
      ]
    },
    comunicacion_canina: {
      titulo: "Comunicación canina",
      señales_tempranas: {
        titulo: "Señales tempranas de miedo, ansiedad y estrés",
        items: [
          "Bostezar, parpadear, lamerse la nariz en exceso",
          "Apartar la cabeza, evitar el contacto visual",
          "Girar el cuerpo o alejarse"
        ]
      },
      señales_escalada: {
        titulo: "Señales de escalada",
        items: [
          "Retroceder lentamente, orejas echadas hacia atrás",
          "Permanecer agachado con la cola entre las patas",
          "Tumbarse con una pata levantada"
        ]
      },
      señales_alerta_critica: {
        titulo: "Señales de alerta críticas",
        items: [
          "Cuerpo rígido, mirada fija",
          "Gruñir",
          "Morder al aire",
          "Morder"
        ]
      }
    },
    comportamiento_canino: {
      titulo: "Comportamiento canino",
      lecciones_basicas: {
        intro: "Para ser un buen conciudadano un perro debe aprender estas lecciones básicas:",
        items: [
          "Caminar con correa",
          "Sentarse",
          "Esperar",
          "Venir",
          "Echarse"
        ],
        nota: "Las lecciones no deben impartirse en el mismo lugar ni en el mismo momento del juego."
      },
      grunir: "Nunca regañe al perro por gruñir; es su forma sutil de mostrar incomodidad y necesidad de espacio. Es una advertencia clara. De no existir, daría como resultado una mordedura.",
      mordeduras_ninos_intro: "Los accidentes por mordedura son más comunes en niños menores de 7 años.",
      ensenar_ninos_intro: "Enseña a los niños a:",
      ensenar_ninos_items: [
        "A tener cuidado con perros que no conocen.",
        "A pedir autorización a quien los conoce para tocarlos.",
        "A no tocarlos cuando están comiendo, descansando o con un juguete.",
        "A extenderles la mano antes de acariciarlos para no asustarlos.",
        "A nunca acercar su cara a la de ellos."
      ]
    },
    problemas_comportamiento_canino: {
      titulo: "Problemas de comportamiento canino",
      intro: "Los comportamientos de tu perrito se consideran un problema si resultan peligrosos para ti o alguien más. Requieren atención especial y muchas veces necesitas ayuda para sobrellevarlos.",
      enriquecimiento_clave: "El enriquecimiento ambiental es clave para controlar problemas de comportamiento como el exceso de conducta exploratoria o el estrés por falta de estímulos.",
      estudios_recientes: {
        intro: "Estudios recientes muestran que:",
        items: [
          "Son la principal causa de abandono.",
          "Pueden afectar la salud de sus tutores (disminuyendo las interacciones sociales, aumentando el estrés, la irritabilidad, la frustración, la carga del cuidador o generando síntomas de depresión y ansiedad)."
        ]
      },
      analisis: "Analiza que está sucediendo en el entorno.",
      mas_frecuentes_intro: "Los más frecuentes",
      mas_frecuentes: [
        "Agresividad (gruñir, lanzar mordiscos o morder) con otros perros",
        "Miedo (a los ruidos) y ansiedad",
        "Incontinencia urinaria o fecal en la casa",
        "Por separación (destrucción de objetos y/o vocalización excesiva al quedarse solos)"
      ],
      tips: {
        intro: "Para que no sea denso, quizá poner en un click quien quiera ver los tips para problemas de comportamiento. Tips:",
        items: [
          "Disminuye la dependencia de tu perro frente a ti.",
          "Elimina el castigo por los comportamientos relacionados.",
          "Proporciona actividades para cuando se quede solo.",
          "Exponlo a breves periodos de separación inicialmente segundos (sales y vuelves a entrar) al ingresar celébrale. Aumenta gradualmente el periodo hasta alcanzar el requerido sin que se repita el comportamiento problema.",
          "Los juguetes huecos que se rellenan con alimento pueden desviar un eventual exceso de conducta exploratoria (algunas veces destructiva).",
          "Se pueden dejar varios juguetes por toda la casa para mantenerlos entretenidos cuando el cuidador está fuera."
        ]
      }
    },
    comunicacion_felina: {
      titulo: "Comunicación felina",
      intro: "El ronroneo y el maullido son su forma de comunicación vocal que acompañan con comunicación postural. En el sentido de alejarse cuando perciben amenaza en algo o alguien o de acortar la distancia con el estímulo.",
      sumision: "Si está agachado y con las orejas aplastadas contra la cabeza, muestra sumisión. Es menos común que en los caninos.",
      saludando: "Si camina hacia el estímulo con la cola en alto y frotando su cuerpo desde la nariz y cabeza hasta la cola, está saludando.",
      juego_cortejo: "Si quiere jugar o cortejar rodará sobre su espalda.",
      amenaza: "Si se acerca con la mirada fija, los bigotes, las orejas y el cuerpo dirigidos hacia delante, las pupilas contraídas, la cola apunta hacia el suelo y se mueve lentamente, está amenazando y necesitando aumentar la distancia o que se detenga el estímulo.",
      miedo: "Si está agachado, escondido queriendo parecer más pequeño, con las pupilas dilatadas y las orejas hacia atrás, está asustado.",
      halloween: "Si está a la defensiva adopta la postura de 'Halloween' arqueando el cuerpo, erizándose por completo, estirando la boca y los bigotes hacia atrás mostrando los dientes, arrugando la nariz y vocalizando, presentando el cuerpo de forma lateral, manteniendo la cabeza mirando el estímulo indeseado y la cola en posición de U invertida.",
      cola_intro: "La cola comunica mucho.",
      cola_significados: [
        {
          signo: "Latigazos",
          significado: "Irritación"
        },
        {
          signo: "Vertical y erizada",
          significado: "Amenaza ofensiva"
        },
        {
          signo: "Arqueada sobre la espalda o en U invertida",
          significado: "Amenaza defensiva"
        },
        {
          signo: "Debajo del cuerpo",
          significado: "Miedo"
        },
        {
          signo: "Vertical sin piloerección (erizar el pelo)",
          significado: "Saludando"
        }
      ]
    },
    problemas_comportamiento_felino: {
      titulo: "Problemas de comportamiento felino",
      eliminacion_inadecuada: {
        titulo: "Eliminación inadecuada",
        descripcion: "Es el problema de comportamiento más reportado.",
        manejo_inmediato: "Se debe abordar inmediatamente o se convertirá en hábito.",
        identificar_gato: "Si hay más de un gato, identificar cuál es.",
        causas_intro: "Causas:",
        causas: [
          {
            nombre: "Aversión a la caja",
            detalle: "La caja en sí, la arena o la ubicación o todos. Suelen eliminar en diferentes superficies y eventualmente..."
          },
          {
            nombre: "Preferencia",
            detalle: "Algunos sencillamente prefieren superficies blandas por lo cual eligen siempre estas y no lo hacen en las que son duras como el suelo. Si no hay preferencia de superficie puede ser la ubicación de la arenera lo que le moleste. Algunos solo rocían pequeñas cantidades de orina para marcar, incluso si están castrados en el caso de los machos (10%) y esterilizadas en el de las hembras (5%). Este comportamiento es más común si hay varios gatos en casa o por gatos cerca de ella."
          },
          {
            nombre: "Frustración",
            detalle: "Dieta restrictiva, falta de juego."
          },
          {
            nombre: "Presencia de objetos nuevos",
            detalle: "Tapetes, muebles."
          }
        ],
        para_identificar_causa_intro: "Para identificar la causa:",
        para_identificar_causa: [
          "Cambia la arena según la superficie de su preferencia, pon un trozo de alfombra por ejemplo para que acuda a la caja. En caso de que prefiera superficie lisa puedes poner un pedazo de baldosa y poca arena.",
          "Mueve la arena de ubicación poco a poco hasta encontrar el lugar de su preferencia. Algunos prefieren una arenera descubierta para poder huir si hay más animales que les intimiden.",
          "Algunos se niegan a usar la caja si esta sucia así sea mínimamente, y eliminan junto a la arenera.",
          "Cambiar de arena debe hacerse de manera gradual.",
          "El tipo de caja influye, los bordes de las que tienen tapa mantienen los olores. Y es ideal proporcionar una más al número de gatos para disminuir la competencia.",
          "Los objetos orinados deben lavarse a profundidad. Aplicar productos para enmascarar el olor no sirve. Evite vinagre y amoniaco. Los neutralizadores de olor solo sirven si apenas está iniciando el marcaje o selección de esa zona.",
          "Intercambia la zona que estaba sucia con un área limpia en la cual ponerle el agua y el alimento. Convertir la zona que estaba ensuciando en zona de juego y dejar allí juguetes puede ayudar.",
          "Limita el acceso al lugar que está ensuciando con objetos o cerrando la puerta.",
          "De ser posible encontrarlo en el momento en el que va a empezar a orinar/defecar donde no deseas haz algún ruido que le desagrade, pero no lo asuste pero que asocie con ese momento."
        ],
        nota_reprender: "Otras formas de reprender al gato generan ansiedad y empeoran el problema."
      }
    }
  },
  comunidad: {
    titulo: "Hermandad 'Compañeros de vida'",
    modulo_opcional: "Módulo opcional: Vinculación con la comunidad de bienestar animal van varios conejos Prana.",
    intro: {
      beneficios_fisicos: "Los animales de compañía enriquecen la vida de sus propietarios de muchas maneras como aumentar la actividad física, disminuir la presión arterial y los riesgos de enfermedades cardiacas.",
      beneficios_psicologicos: "Su tenencia se ha asociado a beneficios psicológicos, como mayor autoestima en los niños, menor riesgo de depresión y mayor compromiso y cohesión social.",
      vinculo_obesidad: "El vínculo del perro y su cuidador es un aspecto poderoso en la estrategia de manejo exitoso de la obesidad."
    },
    dias_internacionales: [
      {
        evento: "Día internacional del gato",
        fecha: "8 de agosto"
      },
      {
        evento: "Día internacional del perro",
        fecha: "21 de julio"
      }
    ],
    clasificacion_usuarios: {
      intro: "De ser posible 'armar' grupos por ubicación por especie y edad de los animales.",
      plan_gratuito: "El gratuito puede ver pero no compartir nada.",
      plan_pago: "Los que pagan comparten y publican.",
      interaccion_email: "¿Quienes estén interesados en interactuar serían por email?",
      intereses_comunes: "Interacción entre usuarios por intereses comunes relacionados con sus animales.",
      socializacion_animales: "Socialización de animales."
    },
    preguntas_comunidad: [
      "¿Es tu primera vez como (tutor) de un animal de compañía? (para alimentar comunidad compañeros de vida)",
      "¿O de esta especie?",
      "¿Cuál es tu recuerdo más lindo con tu animal de compañía?",
      "¿Qué es lo que más te gusta de tu compañero de vida (perro o gato)?",
      "Si ya lo has sido, ¿Qué ha sido lo mejor de serlo? Las mejores respuestas se publican, previa aprobación tácita si desea."
    ],
    perfil_tutor: {
      titulo: "Perfil del propietario (compañero de vida)",
      campos: [
        "País",
        "Departamento",
        "Ciudad / Municipio",
        "Barrio / Vereda",
        "Edad",
        "Número de animales de compañía en el hogar (# gatos o/y #perros)",
        "Login / Recuperación"
      ]
    },
    perfil_compañero_vida: {
      titulo: "Perfil del compañero de vida",
      campos: [
        "Nombre",
        "Sexo",
        "Fecha de nacimiento",
        "Especie (canino o felino)",
        "Raza",
        "Edad (a partir de esta se genera la etapa de vida)",
        "Estado reproductivo (esterilizado o entero)"
      ],
      pregunta_nombre: "¿Cuál es la razón por la cual escogiste el nombre de tu animal de compañía?",
      notas_implementacion: "Cuando el tutor llene 'Especie' debe aparecer el perro o el gato Prana (a diseñar)."
    },
    animacion_logo: {
      descripcion: "Logo Prana y cada animal del logo individual haciendo un saludo o contento moviendo la cola saltando y al final haciendo..."
    }
  }
} as const;

export type PranaVetTextos = typeof PRANAVET_TEXTOS;
