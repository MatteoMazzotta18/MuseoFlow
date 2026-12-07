import { ConflictoStopData } from '../types';

export const CONFLICTO_STOPS: Record<number, ConflictoStopData> = {
  3: {
    stopNumber: 3,
    numberStr: '03',
    screenId: 'stop-03',
    title: 'Elegir un bando',
    artworkPrincipal: 'Aixafem el feixisme (1936), de Pere Català Pic.',
    artworkName: 'Aixafem el feixisme',
    artworkAuthorYear: 'Pere Català Pic · 1936',
    documentLabel: 'Documento 003 recuperado',
    documentText:
      '«Durante la Guerra Civil española, tanto el bando republicano como el franquista utilizaron la cartelística y el fotomontaje como instrumentos de propaganda y movilización».',
    question: '¿Puede una imagen convertirse en un grito de guerra?',
    instruction: 'Observá la imagen e identificá qué tipo de mensaje transmite.',
    options: [
      {
        key: 'A',
        text: 'Una postura de oposición que busca movilizar a la población.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'Una representación neutral, sin posicionamiento político.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Una imagen creada exclusivamente para el entretenimiento.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'El arte también toma partido.',
    feedbackText:
      'Explicación educativa: El arte no siempre observa el conflicto desde fuera; también puede tomar partido (el fotomontaje de la alpargata aplastando la esvástica como símbolo de lucha antifascista).',
    multimedia: {
      type: 'audio',
      label: 'Audio',
      title: 'Explicación educativa',
      description:
        'El arte no siempre observa el conflicto desde fuera; también puede tomar partido (el fotomontaje de la alpargata aplastando la esvástica como símbolo de lucha antifascista).',
      durationSeconds: 45
    },
    additionalDocument: {
      title: 'El comisario, nervio de nuestro ejército popular (1937), de Josep Renau.',
      contextNote:
        'Cartel y fotomontaje de propaganda republicana durante la Guerra Civil española que dialoga con el uso de la imagen como herramienta directa de movilización.'
    },
    nextScreen: 'stop-04',
    nextLabel: 'Continuar a la parada 04',
    nextHint: 'Siguiente: Monstruos'
  },

  4: {
    stopNumber: 4,
    numberStr: '04',
    screenId: 'stop-04',
    title: 'Monstruos',
    artworkPrincipal: 'Triomfator (1968), de Lucebert.',
    artworkName: 'Triomfator',
    artworkAuthorYear: 'Lucebert · 1968',
    documentLabel: 'Documento 004 recuperado',
    documentText:
      '«Tras la devastación de la Segunda Guerra Mundial, los artistas abandonaron la razón y la geometría. En esta pintura tosca y agresiva aparece una figura militar laureada, pero su aspecto es deforme e irracional».',
    question: '¿Por qué representar la victoria militar como una criatura grotesca?',
    instruction: 'Observa los trazos agresivos de la obra. ¿Qué busca denunciar el artista?',
    options: [
      {
        key: 'A',
        text: 'La barbarie del poder y el trauma colectivo que dejan las guerras.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'La admiración heroica hacia los generales victoriosos de la antigüedad.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Un estudio anatómico realista sobre las heridas de combate.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'Lo grotesco frente al mito bélico.',
    feedbackText:
      'Frente a los discursos heroicos sobre la victoria, la deformación expresionista y el trazo agresivo ponen al descubierto la brutalidad del poder militar y las secuelas humanas de la guerra.',
    multimedia: {
      type: 'gallery',
      label: 'Cuadro de imágenes',
      title: 'Informalismo y lo monstruoso en la posguerra',
      description:
        'comparativa visual entre la pintura gestual de Lucebert y el movimiento CoBrA',
      galleryItems: [
        {
          id: 'lucebert-triomfator',
          title: 'Triomfator (1968)',
          subtitle: 'Lucebert · Pintura gestual',
          caption: 'Figura militar laureada tratada con trazos toscos y distorsión expresiva.'
        },
        {
          id: 'cobra-posguerra',
          title: 'Expresión CoBrA',
          subtitle: 'Movimiento CoBrA · Posguerra europea',
          caption: 'Comparativa visual centrada en la espontaneidad, lo primitivo y lo monstruoso tras 1945.'
        }
      ]
    },
    additionalDocument: {
      title: 'El colectivo CoBrA (Copenhague, Bruselas, Ámsterdam).',
      contextNote:
        'Grupo artístico europeo fundado en 1948 que defendió la libertad gestual y el rechazo al racionalismo académico tras la Segunda Guerra Mundial.'
    },
    nextScreen: 'stop-05',
    nextLabel: 'Continuar a la parada 05',
    nextHint: 'Siguiente: Crucifixión'
  },

  5: {
    stopNumber: 5,
    numberStr: '05',
    screenId: 'stop-05',
    title: 'Crucifixión',
    artworkPrincipal: 'Crucifixión (1959), de Antonio Saura.',
    artworkName: 'Crucifixión',
    artworkAuthorYear: 'Antonio Saura · 1959',
    documentLabel: 'Documento 005 recuperado',
    documentText:
      '«Hemos hallado un lienzo cargado de violencia gestual. El autor ha tomado un símbolo religioso tradicional, pero ha desfigurado por completo su rostro con pinceladas negras y agresivas».',
    question: '¿Cómo se transforma un icono sagrado en un grito contra la violencia?',
    instruction: 'Analiza el gesto y la ausencia de color en la obra. ¿Qué transmite esta figura?',
    options: [
      {
        key: 'A',
        text: 'El desgarro existencial y el dolor universal del ser humano ante la guerra y la dictadura.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'Una escena religiosa destinada a decorar un templo tradicional.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'La serenidad espiritual tras superar un conflicto.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'Desgarro existencial en blanco y negro.',
    feedbackText:
      'Explicación educativa: Desgarro existencial (cómo Saura convierte la pintura en metáfora universal del sufrimiento frente a la idealización tradicional).',
    multimedia: {
      type: 'audio',
      label: 'Audio',
      title: 'Explicación educativa: Desgarro existencial',
      description:
        'cómo Saura convierte la pintura en metáfora universal del sufrimiento frente a la idealización tradicional',
      durationSeconds: 48
    },
    additionalDocument: {
      title: 'The Americans (1959), de Robert Frank.',
      contextNote:
        'Serie fotográfica coetánea que rompe con las representaciones complacientes para retratar tensiones sociales, aislamiento y fracturas culturales.'
    },
    nextScreen: 'stop-06',
    nextLabel: 'Continuar a la parada 06',
    nextHint: 'Siguiente: Crónicas -incompletas- de la realidad'
  },

  6: {
    stopNumber: 6,
    numberStr: '06',
    screenId: 'stop-06',
    title: 'Crónicas -incompletas- de la realidad',
    artworkPrincipal: 'The American Way of Life (1949-1976), de Josep Renau.',
    artworkName: 'The American Way of Life',
    artworkAuthorYear: 'Josep Renau · 1949-1976',
    documentLabel: 'Documento 006 recuperado',
    documentText:
      '«En plena Guerra Fría, alguien recortó anuncios de lujo, electrodomésticos y sonrisas perfectas de revistas estadounidenses y los mezcló con imágenes de desigualdad y militarismo».',
    question: '¿Puede la publicidad esconder una guerra silenciosa?',
    instruction: 'Fíjate en el contraste entre el consumo y la crítica social. ¿Cuál es el objetivo de este fotomontaje?',
    options: [
      {
        key: 'A',
        text: 'Desmontar las contradicciones del capitalismo y la propaganda del "sueño americano".',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'Promocionar productos tecnológicos europeos en el mercado estadounidense.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Celebrar el bienestar económico alcanzado tras la posguerra.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'Fotomontaje frente al consumo.',
    feedbackText:
      'Al yuxtaponer anuncios comerciales con escenas de violencia, racismo y guerra, el fotomontaje revela las tensiones ocultas tras las promesas de bienestar de la Guerra Fría.',
    multimedia: {
      type: 'gallery',
      label: 'Cuadro de imágenes',
      title: 'Fotomontaje y crítica al consumo',
      description:
        'secuencia visual de recortes de revistas, cultura pop y crítica política de los años sesenta',
      galleryItems: [
        {
          id: 'renau-recortes',
          title: 'Recortes de revistas ilustradas',
          subtitle: 'Iconografía publicitaria',
          caption: 'Anuncios de confort doméstico y consumo extraídos de la prensa de masas.'
        },
        {
          id: 'renau-contraste',
          title: 'Contraste y crítica política',
          subtitle: 'Fotomontaje de los años sesenta',
          caption: 'Choque entre la estética pop del consumo y las imágenes de conflicto y desigualdad.'
        }
      ]
    },
    additionalDocument: {
      title: 'Hazañas bélicas / Cuadros de Historia (1973-1976), de Equipo Realidad.',
      contextNote:
        'Obra que utiliza la apropiación visual y el lenguaje mediático para cuestionar los relatos históricos oficiales y la cultura visual del consumo.'
    },
    nextScreen: 'stop-07',
    nextLabel: 'Continuar a la parada 07',
    nextHint: 'Siguiente: Cuestionamiento del sistema'
  },

  7: {
    stopNumber: 7,
    numberStr: '07',
    screenId: 'stop-07',
    title: 'Cuestionamiento del sistema',
    artworkPrincipal: 'París, la Cumparsita (1972), de Antoni Miralda y Benet Rosell.',
    artworkName: 'París, la Cumparsita',
    artworkAuthorYear: 'Antoni Miralda y Benet Rosell · 1972',
    documentLabel: 'Documento 007 recuperado',
    documentText:
      '«Un archivo audiovisual muestra una acción insólita en las calles de París tras mayo del 68: un soldado de juguete gigante es paseado como si fuera un monumento oficial frente al Museo del Louvre».',
    question: '¿Qué ocurre cuando ridiculizamos los símbolos del poder en el espacio público?',
    instruction: 'Piensa en el contraste entre un juguete infantil y un monumento nacional. ¿Qué cuestiona esta acción?',
    options: [
      {
        key: 'A',
        text: 'El militarismo y el papel de las instituciones en la legitimación del poder.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'La falta de esculturas modernas en las plazas históricas de París.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'La importancia de la industria juguetera en la economía francesa.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'Ironía en el espacio público.',
    feedbackText:
      'Trasladar un soldado de juguete a escala monumental frente a instituciones emblemáticas convierte la solemnidad militar en sátira crítica sobre cómo se construye y exhibe la autoridad.',
    multimedia: {
      type: 'video',
      label: 'Vídeo',
      title: 'Registro de la acción en el espacio público',
      description:
        'fragmento de la performance/videoinstalación con el soldado de juguete en lugares emblemáticos de París',
      durationSeconds: 52
    },
    additionalDocument: {
      title: 'Spiral Jetty (1970), de Robert Smithson.',
      contextNote:
        'Referencia contemporánea de intervención fuera del marco tradicional del museo que replantea el vínculo entre obra, territorio e institución.'
    },
    nextScreen: 'stop-08',
    nextLabel: 'Continuar a la parada 08',
    nextHint: 'Siguiente: Práctica y representación del cuerpo'
  },

  8: {
    stopNumber: 8,
    numberStr: '08',
    screenId: 'stop-08',
    title: 'Práctica y representación del cuerpo',
    artworkPrincipal: 'Technology/Transformation: Wonder Woman (1978-1979), de Dara Birnbaum.',
    artworkName: 'Technology/Transformation: Wonder Woman',
    artworkAuthorYear: 'Dara Birnbaum · 1978-1979',
    documentLabel: 'Documento 008 recuperado',
    documentText:
      '«Este fragmento de vídeo repite en bucle el giro de transformación de una heroína televisiva. El archivo parece haber sido manipulado para romper la historia original de la serie».',
    question: '¿Cómo influyen los medios de comunicación en los roles de género?',
    instruction: 'Observa la repetición constante de la imagen televisiva. ¿Qué busca revelar la artista?',
    options: [
      {
        key: 'A',
        text: 'Los estereotipos y el papel secundario asignado a la mujer en la cultura visual dominante.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'Los avances técnicos en los efectos especiales de la televisión de los años setenta.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Un homenaje a los cómics clásicos de superhéroes estadounidenses.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'Desmontar la repetición mediática.',
    feedbackText:
      'Al aislar y repetir en bucle el momento de transformación, la apropiación audiovisual interrumpe el relato televisivo para dejar visibles los códigos y estereotipos de género.',
    multimedia: {
      type: 'video',
      label: 'Vídeo',
      title: 'Bucle y apropiación televisiva',
      description:
        'clip editado que interrumpe la narratividad clásica de la serie para evidenciar la construcción de estereotipos',
      durationSeconds: 40
    },
    additionalDocument: {
      title: 'VALIE EXPORT (la identidad y el nombre propio como gesto político).',
      contextNote:
        'Práctica artística feminista que cuestiona las normas de representación del cuerpo femenino y la autoría en la cultura visual.'
    },
    nextScreen: 'stop-09',
    nextLabel: 'Continuar a la parada 09',
    nextHint: 'Siguiente: La crisis del sida y globalización'
  },

  9: {
    stopNumber: 9,
    numberStr: '09',
    screenId: 'stop-09',
    title: 'La crisis del sida y globalización',
    artworkPrincipal: 'Carrying I (1992), de Pepe Espaliú.',
    artworkName: 'Carrying I',
    artworkAuthorYear: 'Pepe Espaliú · 1992',
    documentLabel: 'Documento 009 recuperado',
    documentText:
      '«Encontramos una estructura escultórica que habla de aislamiento, pero también el registro de una acción colectiva donde varias personas transportan en brazos a un cuerpo vulnerable sin que toque el suelo».',
    question: '¿Puede el cuidado colectivo ser una forma de resistencia política?',
    instruction: 'Reflexiona sobre el contexto de la crisis del VIH/sida en los años noventa. ¿Qué denuncia esta obra?',
    options: [
      {
        key: 'A',
        text: 'El estigma, la marginación y la inacción institucional frente a las personas afectadas.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'Los problemas de accesibilidad arquitectónica en los museos contemporáneos.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Una investigación formal sobre el equilibrio de los materiales metálicos.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'El cuidado frente al estigma.',
    feedbackText:
      'Sostener colectivamente un cuerpo vulnerable en el espacio público convierte la fragilidad y la solidaridad en respuesta directa contra el silencio y la exclusión.',
    multimedia: {
      type: 'gallery',
      label: 'Cuadro de imágenes',
      title: 'Cuerpo, fragilidad y cuidado colectivo',
      description:
        'galería de imágenes de la acción Carrying y el contexto de activismo frente a la crisis del VIH',
      galleryItems: [
        {
          id: 'carrying-escultura',
          title: 'Carrying I (1992)',
          subtitle: 'Estructura escultórica · Pepe Espaliú',
          caption: 'Jaula o estructura suspendida que alude al aislamiento y la vulnerabilidad corporal.'
        },
        {
          id: 'carrying-accion',
          title: 'Acción colectiva Carrying',
          subtitle: 'Cuidado y activismo · Años noventa',
          caption: 'Registro de personas formando cadena para transportar un cuerpo sin que toque el suelo.'
        }
      ]
    },
    additionalDocument: {
      title: 'Sin título (1992), de Guillermo Kuitca.',
      contextNote:
        'Obra contemporánea que aborda cartografías íntimas, vulnerabilidad y memoria en el tránsito hacia un mundo globalizado.'
    },
    nextScreen: 'stop-10',
    nextLabel: 'Continuar a la parada 10',
    nextHint: 'Siguiente: El conflicto en la condición humana'
  },

  10: {
    stopNumber: 10,
    numberStr: '10',
    screenId: 'stop-10',
    title: 'El conflicto en la condición humana',
    artworkPrincipal: 'House Beautiful: Bringing the War Home (serie retomada en los 2000), de Martha Rosler.',
    artworkName: 'House Beautiful: Bringing the War Home',
    artworkAuthorYear: 'Martha Rosler · Serie retomada en los 2000',
    documentLabel: 'Documento 010 recuperado',
    documentText:
      '«Último archivo desbloqueado. En la imagen vemos un salón occidental impecable de revista de decoración, pero a través de la ventana o en el sofá irrumpe la cruda realidad de las guerras de Irak y Afganistán».',
    question: '¿Nos hemos acostumbrado a consumir la guerra desde la comodidad del sofá?',
    instruction: 'Observa el choque entre el hogar y el campo de batalla. ¿Cuál es la conclusión final de tu investigación?',
    options: [
      {
        key: 'A',
        text: 'Los medios convierten el conflicto en un espectáculo lejano que integramos sin reaccionar en nuestra vida diaria.',
        isCorrect: true
      },
      {
        key: 'B',
        text: 'El diseño de interiores moderno se inspira en los colores del camuflaje militar.',
        isCorrect: false
      },
      {
        key: 'C',
        text: 'Los conflictos bélicos del siglo XXI ya no tienen impacto en la sociedad actual.',
        isCorrect: false
      }
    ],
    correctKey: 'A',
    feedbackHeading: 'La guerra dentro del espacio doméstico.',
    feedbackText:
      'El choque visual entre el confort cotidiano y las imágenes bélicas denuncia la normalización mediática de la violencia cuando se consume a distancia.',
    multimedia: {
      type: 'video',
      label: 'Vídeo',
      title: 'La guerra en el salón doméstico',
      description:
        'pieza audiovisual que contrasta la estética del hogar contemporáneo con la difusión mediática de los conflictos bélicos',
      durationSeconds: 56
    },
    additionalDocument: {
      title: 'Lady Rosa of Luxembourg (2001), de Sanja Iveković.',
      contextNote:
        'Intervención crítica sobre monumentos públicos, memoria histórica y violencia ejercida contra las mujeres en contextos de conflicto.'
    },
    nextScreen: 'archive-reconstructed',
    nextLabel: 'Finalizar recorrido · Archivo Reconstruido',
    nextHint: 'Has completado las 10 paradas del archivo'
  }
};

export const ARCHIVE_RECONSTRUCTED_CONTENT = {
  title: 'ARCHIVO RECONSTRUIDO',
  status: 'ESTADO DEL ARCHIVO: ESTABLE · RELATO RECUPERADO',
  messageForMartina:
    '«Has logrado conectar las 10 paradas del archivo. A lo largo de este recorrido has descubierto que el arte nunca es neutral: puede ser propaganda o denuncia, arma o refugio, memoria o resistencia. El relato vuelve a estar completo».',
  primaryActionLabel: 'Finalizar recorrido',
  secondaryActionLabel: 'Explorar otro camino'
};
