/*
  Banco de casos de "¿Será un bot?".
  Todos los perfiles son simulados con fines educativos.
  Cada caso tiene seis pestañas, una por familia de señales.

  Campos de una pestaña:
    familia   perfil | tiempo | contenido | red | plataforma | contexto
    titulo    nombre corto de la pista
    dato      observación principal
    metricas  pares [etiqueta, valor] opcionales
    cita      texto entre comillas opcional
    barras    24 valores (0-10) opcionales para el gráfico de cadencia
    senal     true si el dato aumenta la probabilidad de automatización
    fuerza    "fuerte" | "debil" cuando senal es true
    explica   por qué es o no es una señal
    noPrueba  el límite de esa señal
*/

window.CASOS = [
  {
    id: 1,
    titulo: 'La cuenta que nació esta semana',
    foco: 'Perfil',
    perfil: {
      nombre: 'Cúcuta Al Día',
      handle: '@cucuta_aldia_2026',
      bio: 'Noticias 24/7 para nuestra ciudad. Síguenos para más.',
      seguidores: 214,
      siguiendo: 4820,
      posts: 61,
      creada: 'hace 6 días',
      avatar: 'persona',
      tono: 'naranja'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Foto, nombre y bio',
        dato: 'Avatar genérico, nombre que promete cobertura total y bio sin enlace ni identidad.',
        metricas: [['Foto', 'Avatar por defecto'], ['Enlace', 'Ninguno'], ['Responsable', 'No identificado']],
        senal: true,
        fuerza: 'fuerte',
        explica: 'El perfil no tiene rostro, ni web, ni identidad verificable. Es el patrón más común en cuentas desechables.',
        noPrueba: 'Una cuenta nueva y sin foto también puede ser una persona real.'
      },
      {
        familia: 'tiempo',
        titulo: 'Cadencia y horario',
        dato: '61 publicaciones en 6 días. Los picos caen entre las 2 y las 4 de la mañana.',
        barras: [1, 2, 4, 9, 8, 6, 4, 3, 3, 4, 4, 5, 5, 4, 4, 3, 3, 4, 5, 6, 5, 4, 2, 1],
        senal: true,
        fuerza: 'fuerte',
        explica: 'La cadencia no respeta pausas de sueño y se concentra en la madrugada.',
        noPrueba: 'Hay personas que trabajan de noche y publican mucho.'
      },
      {
        familia: 'contenido',
        titulo: 'Texto repetido',
        dato: '41 de sus 61 publicaciones repiten el mismo texto con otro encabezado.',
        cita: 'URGENTE: lo que no te están contando sobre el cierre de los puestos de votación.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La repetición literal es una señal fuerte de contenido copiado o generado en serie.',
        noPrueba: 'Una campaña legítima también puede repetir su mensaje.'
      },
      {
        familia: 'red',
        titulo: 'Seguidores y conversación',
        dato: 'Casi no responde a nadie. Los seguidores llegaron en dos ráfagas.',
        metricas: [['Sigue a', '4.820'], ['La siguen', '214'], ['Ratio', '22:1']],
        senal: true,
        fuerza: 'debil',
        explica: 'La proporción y las ráfagas apuntan a una red comprada o coordinada.',
        noPrueba: 'Las cuentas nuevas suelen seguir a mucha gente para ganar visibilidad.'
      },
      {
        familia: 'plataforma',
        titulo: 'Cómo publica',
        dato: 'Publica desde la app oficial. No tiene etiqueta de automatización.',
        senal: false,
        explica: 'No hay señal técnica. La ausencia de una señal no limpia la cuenta, pero tampoco la acusa.',
        noPrueba: 'Nada. Este dato no aporta en ninguna dirección.'
      },
      {
        familia: 'contexto',
        titulo: 'Cuándo aparece',
        dato: 'Apareció el mismo día en que empezó a circular el rumor del cierre de puestos.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La sincronía con la narrativa sugiere una operación, no una coincidencia.',
        noPrueba: 'Un medio nuevo también puede nacer cubriendo un tema urgente.'
      }
    ],
    veredicto: 'operada',
    cierre: 'Cinco señales de cinco familias. Ninguna basta sola. Juntas describen una cuenta creada para amplificar un rumor.'
  },

  {
    id: 2,
    titulo: 'El reloj',
    foco: 'Tiempo',
    perfil: {
      nombre: 'Frontera Alerta',
      handle: '@frontera_alerta',
      bio: 'Alertas de última hora. Únete al canal.',
      seguidores: 8900,
      siguiendo: 4100,
      posts: 12400,
      creada: 'hace 2 meses',
      avatar: 'logo',
      tono: 'rojo'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Identidad del proyecto',
        dato: 'Logo genérico, bio con enlace a un canal de Telegram y ningún responsable identificable.',
        metricas: [['Enlace', 'Canal de Telegram'], ['Responsable', 'Anónimo']],
        senal: true,
        fuerza: 'debil',
        explica: 'El anonimato no es una prueba, pero reduce la posibilidad de verificar quién está detrás.',
        noPrueba: 'Muchos proyectos ciudadanos también son anónimos por seguridad.'
      },
      {
        familia: 'tiempo',
        titulo: 'Cadencia',
        dato: '240 publicaciones al día, cada 6 minutos, todos los días.',
        barras: [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
        senal: true,
        fuerza: 'fuerte',
        explica: 'La regularidad al minuto es difícil de sostener a mano durante meses.',
        noPrueba: 'Un medio puede programar sus publicaciones.'
      },
      {
        familia: 'contenido',
        titulo: 'Qué publica',
        dato: 'El 70% son el mismo comunicado con distinto titular. El resto son capturas sin fuente.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La combinación de repetición y capturas sin fuente es típica de una operación de amplificación.',
        noPrueba: 'Una campaña legítima también repite su mensaje.'
      },
      {
        familia: 'red',
        titulo: 'Crecimiento',
        dato: 'Sigue a 4.100, la siguen 8.900. Casi todos los seguidores llegaron en la última semana.',
        metricas: [['Seguidores', '8.900'], ['Nuevos', '+6.200 en 7 días']],
        senal: true,
        fuerza: 'fuerte',
        explica: 'Un crecimiento súbito y concentrado sugiere compra o coordinación de seguidores.',
        noPrueba: 'Un pico de seguidores puede venir de una mención viral.'
      },
      {
        familia: 'plataforma',
        titulo: 'Huella técnica',
        dato: 'Publica desde el mismo cliente no oficial que otras 20 cuentas.',
        senal: true,
        fuerza: 'debil',
        explica: 'Compartir cliente conecta la cuenta con un grupo, aunque no prueba coordinación.',
        noPrueba: 'Ese cliente también lo usa gente que programa sus publicaciones.'
      },
      {
        familia: 'contexto',
        titulo: 'Ciclo de vida',
        dato: 'Solo habla de un tema y dejó de publicar cuando el tema salió de tendencia.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Una cuenta que nace y muere con la narrativa se comporta como una operación temporal.',
        noPrueba: 'Un activista también puede concentrarse en una sola causa.'
      }
    ],
    veredicto: 'operada',
    cierre: 'La cadencia perfecta no es el problema. El problema es la combinación de cadencia, repetición y crecimiento comprado.'
  },

  {
    id: 3,
    titulo: 'El loro',
    foco: 'Contenido',
    perfil: {
      nombre: 'Voces de Frontera',
      handle: '@voces_frontera',
      bio: 'Periodista independiente. Amo a Cúcuta.',
      seguidores: 3102,
      siguiendo: 210,
      posts: 1845,
      creada: 'en 2021',
      avatar: 'persona',
      tono: 'azul'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Un perfil cuidado',
        dato: 'Retrato profesional, bio de periodista y enlace a un portafolio.',
        metricas: [['Foto', 'Retrato profesional'], ['Enlace', 'Portafolio activo']],
        senal: false,
        explica: 'Un perfil cuidado no es señal de nada. Los bots también copian buenos perfiles.',
        noPrueba: 'Nada. La buena presencia no confirma ni descarta.'
      },
      {
        familia: 'tiempo',
        titulo: 'Ritmo humano',
        dato: 'Publica en horarios variados, con pausas y fines de semana.',
        senal: false,
        explica: 'La irregularidad es compatible con una persona.',
        noPrueba: 'También se puede programar una cuenta para parecer irregular.'
      },
      {
        familia: 'contenido',
        titulo: 'El mismo párrafo',
        dato: 'El mismo párrafo de 42 palabras aparece en 37 cuentas, con emojis distintos.',
        cita: 'Lo que está pasando en la frontera no es casualidad. Es parte de un plan que nadie quiere que veas.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La copia literal en decenas de cuentas es una de las señales más claras de amplificación coordinada.',
        noPrueba: 'Un texto puede volverse viral y ser copiado por gente real.'
      },
      {
        familia: 'red',
        titulo: 'Quién le responde',
        dato: 'Las respuestas vienen siempre de las mismas 12 cuentas.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Un grupo pequeño que se responde entre sí simula conversación sin audiencia real.',
        noPrueba: 'Un grupo de amigos también se responde siempre.'
      },
      {
        familia: 'plataforma',
        titulo: 'Nombre cambiante',
        dato: 'Cambió de nombre cuatro veces en tres meses.',
        senal: true,
        fuerza: 'debil',
        explica: 'Los cambios frecuentes de identidad dificultan el seguimiento y son comunes en cuentas desechables.',
        noPrueba: 'Alguien puede cambiar de nombre por motivos personales.'
      },
      {
        familia: 'contexto',
        titulo: 'Un solo destino',
        dato: 'Todos sus posts empujan la misma narrativa sobre un candidato.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La especialización total en un solo actor sugiere una cuenta de campaña, no una voz ciudadana.',
        noPrueba: 'Un militante real también puede hablar solo de su candidato.'
      }
    ],
    veredicto: 'operada',
    cierre: 'El perfil parecía humano. El contenido lo delató: 37 cuentas diciendo lo mismo, palabra por palabra.'
  },

  {
    id: 4,
    titulo: 'El club',
    foco: 'Red',
    perfil: {
      nombre: 'Frente Común',
      handle: '@frente_comun_co',
      bio: 'Colectivo ciudadano por la transparencia.',
      seguidores: 842,
      siguiendo: 1190,
      posts: 402,
      creada: 'hace 5 semanas',
      avatar: 'logo',
      tono: 'verde'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Cara pública',
        dato: 'Logo de colectivo, bio institucional y enlace a un formulario.',
        senal: false,
        explica: 'Tener una causa y un formulario no es señal de automatización.',
        noPrueba: 'Nada. Un colectivo legítimo se ve igual.'
      },
      {
        familia: 'tiempo',
        titulo: 'Publicación en bloque',
        dato: 'Publica en los mismos minutos que otras cuentas del colectivo.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La sincronía al minuto entre varias cuentas es difícil de lograr sin coordinación.',
        noPrueba: 'Un equipo puede acordar publicar a la misma hora.'
      },
      {
        familia: 'contenido',
        titulo: 'Un solo tema',
        dato: 'Mensajes variados, todos sobre el mismo tema.',
        senal: false,
        explica: 'Un colectivo puede tener un solo tema. Por sí solo, no dice nada.',
        noPrueba: 'Nada. La especialización no es automatización.'
      },
      {
        familia: 'red',
        titulo: 'Malla cerrada',
        dato: '38 cuentas se siguen mutuamente en bloque y casi no tienen seguidores externos.',
        metricas: [['Cuentas del grupo', '38'], ['Seguidores externos', 'Muy pocos']],
        senal: true,
        fuerza: 'fuerte',
        explica: 'Una red que solo se mira a sí misma amplifica sin audiencia real.',
        noPrueba: 'Un grupo de activistas también puede seguirse entre sí.'
      },
      {
        familia: 'plataforma',
        titulo: 'Origen común',
        dato: 'Las 38 cuentas se crearon la misma semana y usan el mismo cliente.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Compartir fecha de creación y cliente sugiere un mismo operador.',
        noPrueba: 'Una jornada de afiliación puede crear muchas cuentas a la vez.'
      },
      {
        familia: 'contexto',
        titulo: 'Refuerzo artificial',
        dato: '+700 seguidores en 48 horas. Las respuestas vienen solo del grupo.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'El crecimiento y la conversación encerrada simulan apoyo popular.',
        noPrueba: 'Una campaña real también puede crecer rápido.'
      }
    ],
    veredicto: 'operada',
    cierre: 'No era una cuenta. Era un club de 38 cuentas hablando entre ellas para parecer multitud.'
  },

  {
    id: 5,
    titulo: 'El camaleón',
    foco: 'Plataforma',
    perfil: {
      nombre: 'Opinión Real',
      handle: '@opinion_real_7',
      bio: 'Piensa distinto. Piensa libre.',
      seguidores: 1204,
      siguiendo: 300,
      posts: 880,
      creada: 'en 2024',
      avatar: 'paisaje',
      tono: 'morado'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Perfil normal',
        dato: 'Foto de paisaje, bio motivacional y ningún enlace.',
        senal: false,
        explica: 'Un perfil común no es señal de nada.',
        noPrueba: 'Nada. Millones de personas tienen perfiles así.'
      },
      {
        familia: 'tiempo',
        titulo: 'Ritmo irregular',
        dato: 'Publica de forma irregular, con pausas de días.',
        senal: false,
        explica: 'La irregularidad es compatible con una persona.',
        noPrueba: 'También se puede simular.'
      },
      {
        familia: 'contenido',
        titulo: 'Opinión variada',
        dato: 'Opiniones variadas, con errores y humor.',
        senal: false,
        explica: 'La variedad y los errores sugieren escritura humana, aunque no lo prueban.',
        noPrueba: 'Un modelo de lenguaje también puede imitar errores.'
      },
      {
        familia: 'red',
        titulo: 'Conversación normal',
        dato: 'Seguidores reales y conversaciones comunes.',
        senal: false,
        explica: 'Una red normal no descarta nada, pero no aporta señales.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'plataforma',
        titulo: 'Etiqueta de la plataforma',
        dato: 'La plataforma la marcó como cuenta automatizada.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Es la señal más directa que existe, aunque la etiqueta también puede ser un error.',
        noPrueba: 'La etiqueta puede equivocarse o aplicarse a cuentas gestionadas por herramientas.'
      },
      {
        familia: 'contexto',
        titulo: 'Identidad cambiante',
        dato: 'Cambió de nombre cuatro veces y borró 2.000 publicaciones hace una semana.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Borrar el historial y cambiar de identidad justo antes de una campaña es un patrón de ocultamiento.',
        noPrueba: 'Alguien puede borrar su cuenta por seguridad o vergüenza.'
      }
    ],
    veredicto: 'operada',
    cierre: 'Cuatro pestañas parecían humanas. Las dos que importaban estaban escondidas. Por eso se inspecciona, no se adivina.'
  },

  {
    id: 6,
    titulo: 'La temporada',
    foco: 'Contexto',
    perfil: {
      nombre: 'Alerta Cúcuta',
      handle: '@alerta_cucuta',
      bio: 'Defendemos nuestra ciudad.',
      seguidores: 5600,
      siguiendo: 780,
      posts: 310,
      creada: 'hace 3 días',
      avatar: 'logo',
      tono: 'rojo'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Escudo y consigna',
        dato: 'Logo con escudo, bio patriótica y ningún responsable.',
        senal: false,
        explica: 'Un logo y una consigna no son señales. Cualquier grupo puede usarlos.',
        noPrueba: 'Nada. La estética no confirma ni descarta.'
      },
      {
        familia: 'tiempo',
        titulo: 'Franja de ataque',
        dato: 'Publica solo entre las 6 p.m. y las 11 p.m., en ráfagas.',
        barras: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 6, 8, 9, 7, 4, 1],
        senal: true,
        fuerza: 'debil',
        explica: 'La concentración horaria sugiere un equipo trabajando por turnos.',
        noPrueba: 'Una persona también puede publicar al salir del trabajo.'
      },
      {
        familia: 'contenido',
        titulo: 'Un solo blanco',
        dato: 'El 100% de sus publicaciones ataca al mismo candidato.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La monocultura de ataque es típica de una cuenta de campaña negativa.',
        noPrueba: 'Un opositor real también puede criticar solo a un candidato.'
      },
      {
        familia: 'red',
        titulo: 'Seguidores nuevos',
        dato: 'Seguidores recién creados, sin historial ni foto.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Una audiencia sin historia es una audiencia fabricada o comprada.',
        noPrueba: 'Una cuenta nueva puede volverse viral y atraer cuentas nuevas.'
      },
      {
        familia: 'plataforma',
        titulo: 'Misma huella',
        dato: 'Comparte cliente y fecha de creación con otras cuentas de la misma narrativa.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La huella compartida conecta las cuentas con un mismo operador.',
        noPrueba: 'Una campaña legítima también coordina sus herramientas.'
      },
      {
        familia: 'contexto',
        titulo: 'Desaparición',
        dato: 'Dejó de publicar el día después de la elección.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Una cuenta que solo existe durante la campaña no es una voz ciudadana permanente.',
        noPrueba: 'Un usuario puede cansarse del tema y dejar de publicar.'
      }
    ],
    veredicto: 'operada',
    cierre: 'La cuenta no tenía historia antes de la campaña ni después. Existió solo para una temporada.'
  },

  {
    id: 7,
    titulo: 'La vecina',
    foco: 'Humana',
    perfil: {
      nombre: 'Marta R.',
      handle: '@marta_cucuta',
      bio: 'Vecina de La Libertad. Opino de todo un poco.',
      seguidores: 1980,
      siguiendo: 2100,
      posts: 14200,
      creada: 'en 2014',
      avatar: 'persona',
      tono: 'verde'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Una persona con historia',
        dato: 'Foto propia, bio de barrio y una cuenta de hace 12 años.',
        senal: false,
        explica: 'La antigüedad y la coherencia del perfil son señales de humanidad, no de automatización.',
        noPrueba: 'Una cuenta vieja también puede ser comprada.'
      },
      {
        familia: 'tiempo',
        titulo: 'Mucho volumen',
        dato: '120 publicaciones al día, de 6 a.m. a 11 p.m.',
        barras: [0, 0, 0, 0, 0, 1, 3, 5, 7, 8, 9, 8, 7, 8, 8, 7, 6, 5, 3, 2, 1, 0, 0, 0],
        senal: true,
        fuerza: 'debil',
        explica: 'El volumen alto es una señal. Pero el horario tiene pausas de sueño y la actividad es humana.',
        noPrueba: 'Una persona muy activa puede publicar así sin ser un bot.'
      },
      {
        familia: 'contenido',
        titulo: 'Contenido propio',
        dato: 'Opiniones variadas, errores y fotos propias del barrio.',
        senal: false,
        explica: 'La variedad, los errores y las fotos propias son señales de humanidad.',
        noPrueba: 'Nada. Un modelo también puede imitar estos rasgos.'
      },
      {
        familia: 'red',
        titulo: 'Conversación real',
        dato: 'Conversa con vecinos, responde y menciona lugares concretos.',
        senal: false,
        explica: 'La conversación sostenida con personas identificables es difícil de fabricar.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'plataforma',
        titulo: 'Historial limpio',
        dato: 'App oficial, sin etiquetas y 12 años de historial.',
        senal: false,
        explica: 'La ausencia de señales técnicas no prueba nada por sí sola, pero suma contexto.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'contexto',
        titulo: 'Muchos temas',
        dato: 'Habla de muchos temas. No empuja una campaña.',
        senal: false,
        explica: 'La variedad de intereses es compatible con una persona.',
        noPrueba: 'Un operador puede simular variedad para esconderse.'
      }
    ],
    veredicto: 'humana',
    cierre: 'El volumen alto es una señal. Una sola. El resto del perfil la explica: una persona muy activa, con historia y conversaciones reales.'
  },

  {
    id: 8,
    titulo: 'La operación',
    foco: 'Integrador',
    perfil: {
      nombre: 'La Verdad de Cúcuta',
      handle: '@verdad_cucuta',
      bio: 'La verdad que no te cuentan.',
      seguidores: 4300,
      siguiendo: 3900,
      posts: 2100,
      creada: 'hace 2 semanas',
      avatar: 'logo',
      tono: 'naranja'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Marca sin rostro',
        dato: 'Avatar genérico, bio grandilocuente y ningún enlace verificable.',
        senal: true,
        fuerza: 'debil',
        explica: 'La promesa de verdad absoluta sin identidad es un patrón retórico de las operaciones de desinformación.',
        noPrueba: 'Un medio alternativo también puede ser anónimo.'
      },
      {
        familia: 'tiempo',
        titulo: 'Ráfagas sincronizadas',
        dato: 'Publica en ráfagas de 40 segundos con otras 20 cuentas.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La sincronía de segundos entre muchas cuentas es la firma de una operación coordinada.',
        noPrueba: 'Un equipo puede programar publicaciones a la misma hora.'
      },
      {
        familia: 'contenido',
        titulo: 'Copia con variaciones',
        dato: 'El mismo texto aparece en 20 perfiles, con cambios mínimos de emojis y orden.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'Las variaciones mínimas buscan evadir la detección automática sin cambiar el mensaje.',
        noPrueba: 'Un texto viral también se copia con variaciones.'
      },
      {
        familia: 'red',
        titulo: 'Red encerrada',
        dato: 'Se siguen entre sí y casi no tienen seguidores externos.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La red se amplifica a sí misma sin audiencia real.',
        noPrueba: 'Un grupo de amigos también se sigue entre sí.'
      },
      {
        familia: 'plataforma',
        titulo: 'Origen común',
        dato: 'Cliente no oficial. Las cuentas se crearon el mismo día.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La fecha y la herramienta compartidas apuntan a un mismo operador.',
        noPrueba: 'Una jornada de registro puede crear muchas cuentas legítimas.'
      },
      {
        familia: 'contexto',
        titulo: 'Narrativa única',
        dato: 'Aparece con una narrativa y solo la empuja.',
        senal: true,
        fuerza: 'fuerte',
        explica: 'La cuenta existe para una sola narrativa y no tiene vida fuera de ella.',
        noPrueba: 'Un activista también puede dedicarse a una sola causa.'
      }
    ],
    veredicto: 'operada',
    cierre: 'No era una cuenta aislada. Era una operación con fecha de nacimiento, cliente compartido y un solo mensaje.'
  },

  {
    id: 9,
    titulo: 'El fantasma',
    foco: 'Ambiguo',
    perfil: {
      nombre: 'Carlos M.',
      handle: '@carlosm_23',
      bio: '',
      seguidores: 320,
      siguiendo: 410,
      posts: 89,
      creada: 'en 2023',
      avatar: 'persona',
      tono: 'gris'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Tres datos flojos',
        dato: 'Avatar genérico, handle con números y bio vacía.',
        metricas: [['Foto', 'Genérica'], ['Handle', 'Con números'], ['Bio', 'Vacía']],
        senal: true,
        fuerza: 'debil',
        explica: 'Son tres señales débiles en un mismo lugar. Llaman la atención, pero no alcanzan.',
        noPrueba: 'Millones de personas reales tienen perfiles así.'
      },
      {
        familia: 'tiempo',
        titulo: 'Poca actividad',
        dato: 'Publica poco, en horarios irregulares.',
        senal: false,
        explica: 'La baja actividad no es una señal de automatización.',
        noPrueba: 'Un bot también puede estar inactivo.'
      },
      {
        familia: 'contenido',
        titulo: 'Voz propia',
        dato: 'Opiniones variadas, con errores y humor.',
        senal: false,
        explica: 'La variedad y los errores apuntan a una persona.',
        noPrueba: 'Un modelo puede imitarlos.'
      },
      {
        familia: 'red',
        titulo: 'Amigos y familia',
        dato: 'Conversaciones de ida y vuelta con gente conocida.',
        senal: false,
        explica: 'La conversación sostenida es difícil de simular.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'plataforma',
        titulo: 'Sin etiquetas',
        dato: 'App oficial, sin etiquetas de automatización.',
        senal: false,
        explica: 'No hay señales técnicas.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'contexto',
        titulo: 'Sin causa fija',
        dato: 'Actividad escasa, sin tema fijo.',
        senal: false,
        explica: 'No hay una narrativa que la cuenta esté empujando.',
        noPrueba: 'Nada.'
      }
    ],
    veredicto: 'no-concluyente',
    cierre: 'Un perfil flojo no es un bot. Con estos datos no se puede afirmar nada, y decirlo también es una respuesta válida.'
  },

  {
    id: 10,
    titulo: 'Los seguidores comprados',
    foco: 'Ambiguo',
    perfil: {
      nombre: 'Andrés P.',
      handle: '@andres_p_oficial',
      bio: 'Contador. Cúcuta. Opiniones a título personal.',
      seguidores: 18700,
      siguiendo: 300,
      posts: 640,
      creada: 'en 2018',
      avatar: 'persona',
      tono: 'azul'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Identidad verificable',
        dato: 'Retrato real, bio con oficio y enlace a su negocio.',
        metricas: [['Foto', 'Retrato propio'], ['Enlace', 'Negocio activo']],
        senal: false,
        explica: 'Una identidad verificable no descarta la compra de seguidores, pero no es señal de automatización.',
        noPrueba: 'Nada. La identidad no mide la autenticidad de la audiencia.'
      },
      {
        familia: 'tiempo',
        titulo: 'Ritmo tranquilo',
        dato: 'Publica dos o tres veces por semana.',
        senal: false,
        explica: 'El ritmo bajo es compatible con una persona.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'contenido',
        titulo: 'Contenido propio',
        dato: 'Coherente, con historia personal y fotos propias.',
        senal: false,
        explica: 'El contenido propio no es señal de automatización.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'red',
        titulo: 'Crecimiento anómalo',
        dato: '+15.000 seguidores en una semana. Muchos sin foto ni actividad.',
        metricas: [['Nuevos', '+15.000 en 7 días'], ['Perfiles vacíos', 'Mayoría']],
        senal: true,
        fuerza: 'fuerte',
        explica: 'Una audiencia sin actividad es la firma de una compra de seguidores.',
        noPrueba: 'Un video viral también puede atraer cuentas nuevas.'
      },
      {
        familia: 'plataforma',
        titulo: 'Sin etiquetas',
        dato: 'App oficial, sin etiquetas de automatización.',
        senal: false,
        explica: 'No hay señales técnicas.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'contexto',
        titulo: 'Compra para campaña',
        dato: 'Compró seguidores para una campaña, pero su contenido es suyo.',
        senal: true,
        fuerza: 'debil',
        explica: 'Comprar seguidores infla la percepción de apoyo, aunque no convierte la cuenta en un bot.',
        noPrueba: 'La compra de seguidores no prueba que el contenido sea falso.'
      }
    ],
    veredicto: 'no-concluyente',
    cierre: 'Comprar seguidores es una señal. No convierte la cuenta en un bot ni prueba que su contenido sea falso.'
  },

  {
    id: 11,
    titulo: 'La profesora',
    foco: 'Humana',
    perfil: {
      nombre: 'Lucía Méndez',
      handle: '@luciaprofe',
      bio: 'Profesora de sociales. Cúcuta. Pienso en voz alta.',
      seguidores: 2340,
      siguiendo: 1890,
      posts: 9800,
      creada: 'en 2015',
      avatar: 'persona',
      tono: 'verde'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Una cara conocida',
        dato: 'Foto propia, bio con oficio y enlace a un blog personal.',
        metricas: [['Foto', 'Propia'], ['Enlace', 'Blog activo']],
        senal: false,
        explica: 'Una identidad verificable no es señal de automatización.',
        noPrueba: 'Nada. Un operador también puede construir un perfil creíble.'
      },
      {
        familia: 'tiempo',
        titulo: 'Mucho volumen',
        dato: '80 publicaciones al día durante el año escolar, con pausas nocturnas.',
        barras: [0, 0, 0, 0, 0, 1, 3, 5, 7, 8, 8, 7, 6, 7, 8, 8, 7, 6, 4, 3, 2, 1, 0, 0],
        senal: true,
        fuerza: 'debil',
        explica: 'El volumen alto es una señal, pero el horario y las pausas son humanos.',
        noPrueba: 'Una persona muy activa puede publicar así sin ser un bot.'
      },
      {
        familia: 'contenido',
        titulo: 'Voz propia',
        dato: 'Opiniones variadas, errores de tipeo, fotos del colegio y respuestas a estudiantes.',
        senal: false,
        explica: 'La variedad, los errores y las fotos propias son señales de humanidad.',
        noPrueba: 'Un modelo también puede imitar estos rasgos.'
      },
      {
        familia: 'red',
        titulo: 'Conversación real',
        dato: 'Responde a estudiantes, vecinos y colegas. Menciona lugares concretos.',
        senal: false,
        explica: 'La conversación sostenida con personas identificables es difícil de fabricar.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'plataforma',
        titulo: 'App oficial',
        dato: 'Publica desde la app oficial, sin etiquetas de automatización.',
        senal: false,
        explica: 'No hay señales técnicas.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'contexto',
        titulo: 'Muchos temas',
        dato: 'Habla de educación, familia y noticias locales. No empuja una campaña.',
        senal: false,
        explica: 'La variedad de intereses es compatible con una persona.',
        noPrueba: 'Un operador puede simular variedad para esconderse.'
      }
    ],
    veredicto: 'humana',
    cierre: 'Publica mucho y opina de todo. Eso no la convierte en un bot. La conversación y la historia la explican.'
  },

  {
    id: 12,
    titulo: 'El community manager',
    foco: 'Humana',
    perfil: {
      nombre: 'Panadería La Esquina',
      handle: '@panaderia_esquina',
      bio: 'Pan fresco desde 1998. Calle 10 #4-23. Pedidos por WhatsApp.',
      seguidores: 8400,
      siguiendo: 320,
      posts: 3100,
      creada: 'en 2017',
      avatar: 'logo',
      tono: 'naranja'
    },
    tabs: [
      {
        familia: 'perfil',
        titulo: 'Un negocio real',
        dato: 'Logo, bio con dirección y enlace a WhatsApp. La cuenta tiene 8 años.',
        metricas: [['Negocio', 'Panadería'], ['Enlace', 'WhatsApp']],
        senal: false,
        explica: 'Un negocio verificable no es señal de automatización.',
        noPrueba: 'Nada. Un negocio también puede comprar seguidores.'
      },
      {
        familia: 'tiempo',
        titulo: 'Puntual como el pan',
        dato: 'Publica todos los días a las 7:00, 12:00 y 18:00.',
        metricas: [['Frecuencia', '3 posts al día'], ['Horario', 'Exacto']],
        senal: true,
        fuerza: 'debil',
        explica: 'La regularidad sugiere programación, no una operación de manipulación.',
        noPrueba: 'Programar publicaciones es una práctica normal en un negocio.'
      },
      {
        familia: 'contenido',
        titulo: 'Fotos y pedidos',
        dato: 'Fotos de pan, precios y respuestas personales a clientes.',
        senal: false,
        explica: 'El contenido propio y las respuestas personalizadas son señales de humanidad.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'red',
        titulo: 'Clientes del barrio',
        dato: 'Comentarios de clientes, pedidos y conversaciones locales.',
        senal: false,
        explica: 'La conversación con clientes reales es difícil de fabricar.',
        noPrueba: 'Nada.'
      },
      {
        familia: 'plataforma',
        titulo: 'Herramienta de programación',
        dato: 'Usa una herramienta para programar publicaciones. Sin etiqueta de automatización.',
        senal: true,
        fuerza: 'debil',
        explica: 'Programar es una forma de automatización, pero no implica operar una cuenta falsa.',
        noPrueba: 'La herramienta no dice nada sobre la intención de quien la usa.'
      },
      {
        familia: 'contexto',
        titulo: 'Ocho años de historia',
        dato: 'La panadería existe desde 1998 y la cuenta desde 2017.',
        senal: false,
        explica: 'La historia del negocio es contexto, no una señal de automatización.',
        noPrueba: 'Nada.'
      }
    ],
    veredicto: 'humana',
    cierre: 'Publica a la misma hora todos los días porque usa un programador. Eso no la convierte en un bot: detrás hay una panadería y una persona que responde los pedidos.'
  }
];
