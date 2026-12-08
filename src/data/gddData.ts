export interface WeaponSpec {
  id: 'pistol' | 'knife';
  codigo: string;
  nombre: string;
  origen: string;
  calibre: string;
  cargador: string;
  ruidoMetros: number;
  retroceso: string;
  sigilo: string;
  impactoCordura: string;
  ventajas: string;
  desventajas: string;
  usoTactico: string;
}

export interface EnemySpec {
  id: string;
  categoria: 'Humana' | 'Sobrenatural';
  subtitulo: string;
  nombre: string;
  apariencia: string;
  comportamientoIA: string;
  debilidad: string;
  amenaza: string;
}

export interface LevelSpec {
  id: string;
  numero: string;
  anio: string;
  titulo: string;
  ubicacion: string;
  sinopsis: string;
  arquitectura: string;
  narrativaAmbiental: string[];
  objetivos: string[];
}

export interface ArchiveDocument {
  id: string;
  codigo: string;
  clasificacion: string;
  fecha: string;
  origen: string;
  titulo: string;
  contenido: string;
  tieneAudio: boolean;
  esNotaHistorica?: boolean;
  frecuencia?: string;
  vozNombre: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr';
  vozRol: string;
  vozEstilo: string;
  bloqueadoPorDefecto: boolean;
  fasePista?:
    | 'Contexto Previo'
    | 'Crónicas Históricas (1976–1983)'
    | 'Fase 1 · Noche de los Lápices'
    | 'Fase 2 · Imprenta'
    | 'Fase 3 · Sótano'
    | 'Fase 4 · Av. Corrientes'
    | 'Fase 5 · TV 78 Mundial'
    | 'Fase 6 · Plaza de Mayo'
    | 'Fase 7 · Democracia 1983'
    | 'Epílogo · Democracia 1983';
  pistaUbicacion?: string;
}

export const GAME_CONCEPT = {
  titulo: 'SOMBRA Y SILENCIO',
  subtitulo: 'Crónicas de la Resistencia · Buenos Aires, 1974–1983',
  logline:
    'En una Buenos Aires y La Plata tomadas por la lluvia, el toque de queda y los Ford Falcon verdes sin patente, Martín Sosa —tipógrafo sindical que busca a su hermana desaparecida Lucía— auxilia a estudiantes secundarios durante la Noche de los Lápices y se infiltra en imprentas allanadas, centros clandestinos y la planta del Mundial 78 para rescatar testigos y exponer pruebas, pagando el precio más alto para que el país recupere la verdad y la democracia.',
  protagonista: {
    nombre: 'Martín Sosa',
    edad: '29 años · Tipógrafo de Avellaneda y Enlace Clandestino',
    motivacion:
      'Su hermana menor, Lucía Sosa (estudiante de arquitectura y delegada barrial), fue secuestrada en febrero de 1976 por un grupo de tareas sin identificación. Desde entonces Martín auxilia a centros estudiantiles en La Plata durante la Noche de los Lápices, imprime boletines nocturnos y desciende a los subsuelos convencido de que cada nombre rescatado impide que el olvido sea definitivo.',
    destino:
      'En la madrugada del 25 de junio de 1978, herido y cercado dentro de la sala de transmisores de Planta TV 78, entrega el morral con las pruebas a Morales por el desagüe y traba la puerta blindada desde adentro para sostener la emisión auxiliar hacia el exterior. Cae antes del amanecer, pero sus documentos llegan al mundo y ayudan a abrir el camino hacia la democracia de 1983.'
  },
  actos: [
    {
      periodo: 'ANTECEDENTES · 1974–1975',
      titulo: 'La Antesala del Silencio',
      resumen:
        'Antes del golpe formal, grupos parapoliciales y autos sin identificación ya hostigaban talleres gráficos, universidades y comisiones internas del cordón industrial sur. Allí nace la red de enlaces barriales donde Martín Sosa y Morales tabican el subsuelo de Avellaneda para resguardar el primer archivo secreto.'
    },
    {
      periodo: 'ACTO I · SEPTIEMBRE 1976 – 1977',
      titulo: 'La Noche de los Lápices y la Imprenta',
      resumen:
        'Tras el secuestro de Lucía y el golpe de 1976, Martín intenta resguardar los petitorios estudiantiles en La Plata durante los operativos de la Noche de los Lápices antes de replegarse a la clandestinidad en Avellaneda para imprimir boletines de denuncia y evacuar las matrices de plomo cuando la patota cerca el galpón.'
    },
    {
      periodo: 'ACTO II · MAYO–JUNIO 1978',
      titulo: 'La Máscara del Mundial',
      resumen:
        'Mientras los reflectores oficiales celebran los partidos, Martín desciende al sótano de detención para rescatar a Morales y cruza Avenida Corrientes bajo lluvia hasta infiltrarse en la Planta TV 78. Sabe que el doble anillo de retenes militares alrededor de la emisora casi no deja salida.'
    },
    {
      periodo: 'ACTO III · 1978–1983',
      titulo: 'Sacrificio y Retorno Democrático',
      resumen:
        'Martín no sale con vida de TV 78, pero logra deslizar el morral impermeable hacia Morales y emitir los testimonios por la banda auxiliar antes de que derriben la compuerta. Los legajos cruzan la frontera, rompen el cerco de censura y el 10 de diciembre de 1983 vuelven a luz pública en una Argentina democrática.'
    }
  ],
  finalTragico: {
    titulo: 'Epílogo · La Oscuridad que Cede al Amanecer',
    subtitulo: 'Destino de Martín Sosa y Victoria de la Memoria (1978–1983)',
    capitulos: [
      {
        fecha: '25 DE JUNIO DE 1978 · SALA DE TRANSMISORES TV 78',
        encabezado: 'La Compuerta Trabada desde Adentro',
        texto:
          'Con el hombro desgarrado por una ráfaga de retén y las sirenas retumbando en el pasillo de monitores, Martín alcanza la rejilla del desagüe sur. Empuja el morral sellado con las planchas de Avellaneda, las actas de traslado del sótano y las cintas de censura hacia las manos de Morales. Cuando Morales grita que lo espere, Martín deja caer el pasador de hierro por dentro y apoya el cuerpo contra la consola para mantener arriba la palanca de emisión auxiliar hasta que el piloto rojo confirma la recepción en Montevideo y París.'
      },
      {
        fecha: '1979–1982 · REDACCIÓN EN EL EXILIO',
        encabezado: 'Las Pruebas Rompen el Cerco',
        texto:
          'Los microfilms y las cintas rescatadas por Morales circulan en diarios europeos, organismos internacionales y boletines clandestinos dentro del país. Los nombres de los responsables, las patentes de los Falcon y las planillas sin expediente judicial desarman la versión oficial del régimen y fortalecen las rondas de familiares en Plaza de Mayo.'
      },
      {
        fecha: '10 DE DICIEMBRE DE 1983 · AVENIDA DE MAYO',
        encabezado: 'El País que Martín No Llegó a Ver',
        texto:
          'Entre campanas, banderas y abrazos bajo el primer día de democracia recuperada, Morales —con el pelo ya gris y el viejo sello de plomo de Martín en el bolsillo— entrega los archivos originales ante la comisión de verdad y justicia. Martín Sosa quedó para siempre en aquel sótano de junio del 78, pero su sacrificio aseguró que ninguna generación futura tenga que escribir su memoria a escondidas.'
      }
    ]
  },
  direccionAudiovisual: {
    iluminacion:
      'Chiaroscuro extremo inspirado en el cine policial argentino de los años 70 y el terror atmosférico. Linterna de haz estrecho con caída cuadrática de luz, tubos fluorescentes de sótano que titilan antes de cortarse y faroles de sodio ámbar reflejados sobre los adoquines mojados de Buenos Aires.',
    estetica:
      'Hormigón brutalista húmedo, azulejos verdosos del Subte, persianas metálicas bajas en Avenida Corrientes, afiches oficiales del Mundial 78 rasgados sobre pintadas clandestinas y grano fotoquímico de 16 mm que se intensifica cuando sube la paranoia.',
    sonido:
      'Lluvia constante sobre chapas y empedrado, el ronroneo grave de motores seis cilindros regulando en la esquina, interferencias de radio AM con marchas militares distorsionadas y comunicados de junta que se superponen con latidos cardíacos y susurros cuando se corta la luz.',
    hudDiegetico:
      'Sin barras flotantes artificiales: la integridad física se percibe en la respiración, la postura y el pulso del visor; la batería de la linterna se mide en la intensidad real del haz; la munición se verifica retirando el cargador y las pruebas se ordenan en una carpeta física de cartón manila.'
  },
  mecanicaVerdad: {
    nombre: 'El Peso de la Verdad',
    descripcion:
      'Cada documento clasificado, plancha de impresión o testimonio rescatado modifica activamente las reglas del mapa y del combate. Exponer la verdad no es un mero coleccionable: fractura el poder material y simbólico del aparato represivo.',
    niveles: [
      {
        umbral: '0–25% de Pruebas',
        estado: 'Censura Absoluta',
        efecto:
          'Niebla densa en las avenidas, radios saturadas de estática militar y entidades sobrenaturales con resistencia física reforzada.'
      },
      {
        umbral: '26–50% de Pruebas',
        estado: 'Primeras Filtraciones',
        efecto:
          'Se habilitan refugios en confiterías y pasajes de correo clandestino; el medidor base de paranoia desciende un 15%.'
      },
      {
        umbral: '51–75% de Pruebas',
        estado: 'Desgaste del Aparato',
        efecto:
          'Las patrullas pierden coordinación por radio y tardan más en pedir refuerzos de Falcon; los espectros sufren daño completo con luz y plomo.'
      },
      {
        umbral: '76–100% de Pruebas',
        estado: 'Verdad Irrefutable',
        efecto:
          'La censura cede en los sectores clave del distrito; las entidades se disipan ante los reflectores y se abren las rutas de extracción hacia el exterior.'
      }
    ]
  }
};

export const ARSENAL_DATA: WeaponSpec[] = [
  {
    id: 'pistol',
    codigo: 'ARM-01',
    nombre: 'Pistola Ballester-Molina',
    origen: 'Hispano Argentina Fábrica de Automóviles (HAFDASA)',
    calibre: '.45 ACP (11,25 mm)',
    cargador: '7 + 1 proyectiles',
    ruidoMetros: 28,
    retroceso: 'Moderado y controlable en tiro pausado',
    sigilo: 'Óptimo: se oculta bajo el impermeable sin penalizar velocidad',
    impactoCordura: 'Única arma de fuego del enlace; cada disparo obliga a cuidar las pocas balas disponibles',
    ventajas: 'Fiable bajo lluvia y barro, gran poder de detención a corta y media distancia y silueta discreta.',
    desventajas: 'Capacidad limitada a 7 tiros, munición escasa y estampido audible en pasillos cerrados.',
    usoTactico: 'Reservada para neutralizar centinelas armados o cortar el paso del Falcon cuando no queda margen para el sigilo.'
  },
  {
    id: 'knife',
    codigo: 'ARM-02',
    nombre: 'Cuchillo Tramontina',
    origen: 'Hoja dentada de acero inoxidable · Cabo de madera remachado',
    calibre: 'Arma blanca cuerpo a cuerpo',
    cargador: 'Sin munición (uso ilimitado)',
    ruidoMetros: 0,
    retroceso: 'Nulo (corte rápido a corta distancia)',
    sigilo: 'Total: cero emisión acústica; no alerta a patrullas ni retenes cercanos',
    impactoCordura: 'Exige acercarse al peligro, pero evita el pánico de delatarse con un disparo',
    ventajas: 'Nunca se queda sin carga, ataca en completo silencio y remata guardias sorprendidos o espectros debilitados por la linterna.',
    desventajas: 'Alcance estrictamente cuerpo a cuerpo; ineficaz contra disparos a distancia si te descubren en un pasillo abierto.',
    usoTactico: 'Recurso principal para ahorrar proyectiles .45 ACP, emboscar por la espalda y defenderse cuando el cargador queda vacío.'
  }
];

export const BESTIARY_DATA: EnemySpec[] = [
  {
    id: 'patota',
    categoria: 'Humana',
    subtitulo: 'Arquetipo Táctico I · Infantería Parapolicial',
    nombre: 'Patrulla del Grupo de Tareas',
    apariencia:
      'Operativos de civil con camperas de cuero oscuro, impermeables húmedos, anteojos oscuros incluso de noche y brazaletes identificatorios improvisados. Portan linternas pesadas y subfusiles Halcón o fusiles FAL.',
    comportamientoIA:
      'Patrullan en binomios cubriendo ángulos opuestos. Se comunican por radio portátil: si detectan el haz de tu linterna o escuchan un disparo, uno avanza flanqueando mientras el otro pide apoyo al vehículo de la esquina.',
    debilidad:
      'Apagar la linterna en zonas de sombra, arrojar objetos para desviar su cono de visión y atacar sus flancos antes de que modulen por radio.',
    amenaza: 'Alta · Precisión letal en pasillos iluminados'
  },
  {
    id: 'falcon',
    categoria: 'Humana',
    subtitulo: 'Arquetipo Táctico II · Unidad Centinela Móvil',
    nombre: 'El Ford Falcon Verde (Sin Patente)',
    apariencia:
      'Sedán verde oliva sin chapas identificatorias, vidrios polarizados y el baúl ligeramente vencido por el peso de armamento. Sus faros amarillos cortan la niebla de Avenida Corrientes como reflectores de vigilancia.',
    comportamientoIA:
      'Recorre avenidas principales imponiendo el toque de queda. Si sus faros te encuadran durante más de dos segundos, clava los frenos, abre las cuatro puertas y despliega una escuadra táctica completa.',
    debilidad:
      'No puede ingresar a pasajes peatonales, galerías comerciales cerradas ni bocas del Subte. Disparar desde cobertura a la línea de fuego obliga a replegarse al retén.',
    amenaza: 'Extrema · Cierre de arterias y refuerzos inmediatos'
  },
  {
    id: 'silenciado',
    categoria: 'Sobrenatural',
    subtitulo: 'Entidad I · Horror de la Desaparición Forzada',
    nombre: 'El Silenciado',
    apariencia:
      'Figura humana alargada, sin rostro definido, compuesta de hollín húmedo, cinta de embalaje gris y polvo de revoque arrancado de paredes de sótano. Deja rastros oscuros de tinta y ceniza donde pisa.',
    comportamientoIA:
      'Acecha únicamente cuando la oscuridad es total o cuando la paranoia supera el 50%. No hace ruido al acercarse; su presencia se anuncia por un zumbido grave en los oídos y el parpadeo nervioso de las lámparas.',
    debilidad:
      'Concentrar el haz de la linterna sobre su torso ralentiza su avance; un tiro de Ballester-Molina bajo luz o un corte certero de Tramontina tras iluminarlo lo disipa temporalmente.',
    amenaza: 'Alta · Drena cordura y embosca en la oscuridad'
  },
  {
    id: 'ojo-estatico',
    categoria: 'Sobrenatural',
    subtitulo: 'Entidad II · Metáfora de la Censura y el Espionaje',
    nombre: 'El Ojo Estático',
    apariencia:
      'Masa suspendida de cables telefónicos trenzados, cintas magnetofónicas rotas y un tubo de rayos catódicos encendido que emite nieve televisiva y fragmentos de comunicados oficiales.',
    comportamientoIA:
      'Flota en cruces de pasillos y salas de interrogatorio. Al fijar vista sobre el protagonista, satura el campo visual con interferencias VHS y transmite tu ubicación acústica a todas las patrullas humanas del piso.',
    debilidad:
      'Cortar la línea de visión detrás de columnas de hormigón, apagar la linterna y desplazarse agachado sin emitir ruido hasta salir de su radio electromagnético.',
    amenaza: 'Crítica · Delación automática y colapso sensorial'
  },
  {
    id: 'eco-sirena',
    categoria: 'Sobrenatural',
    subtitulo: 'Entidad III · Trauma Colectivo Urbano',
    nombre: 'El Eco de la Sirena',
    apariencia:
      'Silueta traslúcida envuelta en lluvia estática y pañuelos desgarrados que emerge entre las columnas de los pórticos porteños cuando se activa una alarma o un toque de queda.',
    comportamientoIA:
      'No persigue por contacto directo: emite ondas de pánico acústico que imitan sirenas lejanas y marchas distorsionadas, invirtiendo brevemente la percepción direccional del sonido y duplicando el consumo de estamina.',
    debilidad:
      'Recuperar documentos de memoria y activar transmisores clandestinos reduce su intensidad hasta hacerla desaparecer.',
    amenaza: 'Media-Alta · Desorientación táctica y pánico'
  },
  {
    id: 'carancho',
    categoria: 'Humana',
    subtitulo: 'Arquetipo Táctico III · Inspector Civil y Espía',
    nombre: 'El Carancho de Inteligencia',
    apariencia:
      'Individuo de traje gris, impermeable gastado y portafolios de cuero, mezclado entre transeúntes y cafés. Utiliza una pistola con silenciador y una cámara oculta con flash cegador.',
    comportamientoIA:
      'Acecha en plazas y confiterías. Si ilumina al protagonista con su flash, desorienta el visor y alerta instantáneamente a las patrullas cercanas.',
    debilidad:
      'Atacar con el Tramontina desde la cobertura o disparar primero antes de que despliegue el flash.',
    amenaza: 'Alta · Emboscada y delación encubierta'
  },
  {
    id: 'zorro-gris',
    categoria: 'Sobrenatural',
    subtitulo: 'Entidad IV · Espectro del Toque de Queda',
    nombre: 'El Zorro Gris (Fantasma Callejero)',
    apariencia:
      'Sombra translúcida con sombrero de ala ancha y gabardina que se desliza por las paredes de los edificios y arcos de la Plaza de Mayo.',
    comportamientoIA:
      'Imita pasos idénticos a los tuyos detrás de las esquinas para provocar paranoia y consumir estamina antes de desaparecer en el asfalto.',
    debilidad:
      'Apunta con la linterna directamente a su silueta para disipar su presencia espectral.',
    amenaza: 'Media · Desgaste psicológico y paranoia'
  }
];

export const LEVELS_DATA: LevelSpec[] = [
  {
    id: 'noche-lapices',
    numero: '01',
    anio: 'SEPT. 1976',
    titulo: 'La Noche de los Lápices',
    ubicacion: 'Casco Urbano y Escuelas Secundarias · La Plata, Buenos Aires',
    sinopsis:
      'Madrugada del 16 de septiembre de 1976. Las patotas cierran las diagonales de La Plata bajo llovizna para secuestrar a los estudiantes secundarios que reclamaron por el Boleto Estudiantil. Martín acude para rescatar sus petitorios y credenciales antes de que borren todo rastro.',
    arquitectura:
      'Patios y galerías de escuela secundaria, veredas arboladas de tilos con persianas bajas, intersecciones en diagonal cortadas por barricadas y un Ford Falcon sin patente vigilando rumbo al refugio de Diagonal 74.',
    narrativaAmbiental: [
      'Afiches hechos a mano y carteles escolares reclamando el Boleto Estudiantil Secundario.',
      'Mochilas y carpetas de Bellas Artes abandonadas en las veredas mojadas tras la irrupción nocturna.',
      'Faros amarillos cortando la neblina entre los tilos y sirenas lejanas sobre la Avenida 7.'
    ],
    objetivos: [
      'Recuperar las 3 pruebas estudiantiles: el petitorio, las credenciales escolares y el croquis de retenes.',
      'Evitar o neutralizar al retén del Falcon Verde y las patrullas nocturnas usando cobertura, pistola .45 o Tramontina.',
      'Alcanzar el refugio seguro de Diagonal 74 para poner a salvo las listas antes del amanecer.'
    ]
  },
  {
    id: 'imprenta',
    numero: '02',
    anio: '1977',
    titulo: 'La Imprenta Subterránea',
    ubicacion: 'Subsuelo fabril · Avellaneda, Provincia de Buenos Aires',
    sinopsis:
      'Una antigua gráfica sindical funciona detrás de una pared falsa de ladrillo hueco bajo un depósito textil. La patota acaba de cortar la calle y comienza a revisar el galpón superior.',
    arquitectura:
      'Laberinto estrecho de prensas tipográficas Minerva, pilas de bobinas de papel diario, pasillos de servicio húmedos con azulejos partidos y una escalera trasera conectada con los desagües.',
    narrativaAmbiental: [
      'Planchas de plomo todavía tibias con titulares censurados de prensa obrera.',
      'Tazas de café frío y cigarrillos apagados apurados en ceniceros de chapa.',
      'Ruidos de botas y culatazos resonando desde la planta baja sobre las vigas del techo.'
    ],
    objetivos: [
      'Infiltrarse sin encender alarmas y recuperar 3 juegos de planchas y volantes democráticos.',
      'Gestionar la carga de la linterna aprovechando la penumbra entre las máquinas.',
      'Abrir la compuerta trasera hacia el túnel de desagüe y descender hacia el tercer sector.'
    ]
  },
  {
    id: 'centro-clandestino',
    numero: '03',
    anio: '1978',
    titulo: 'El Sótano del Centro Clandestino',
    ubicacion: 'Subsuelo de edificio oficial · Zona Norte, Capital Federal',
    sinopsis:
      'El pasadizo conecta con las celdas de un centro clandestino donde se retiene a un enlace clave que memorizó la red de imprentas y los nombres de los responsables del operativo.',
    arquitectura:
      'Pasillos largos de hormigón visto, puertas de chapa pesada con mirillas corredizas, tubos fluorescentes que titilan con un zumbido de 50 Hz y salas de archivo inundadas por filtraciones.',
    narrativaAmbiental: [
      'Iniciales y fechas talladas con uñas o hebillas detrás de los marcos metálicos.',
      'Una radio portátil abandonada que repite comunicados oficiales entre interferencias.',
      'Manchas de humedad que parecen respirar cuando el nivel de paranoia supera el umbral crítico.'
    ],
    objetivos: [
      'Soportar la presión psicológica en la oscuridad mientras El Silenciado y El Ojo Estático rondan el corredor.',
      'Liberar al compañero Morales en la Celda A-3 y recuperar las 2 pruebas clave del sótano.',
      'Asegurar el libro de actas y la nómina de traslados antes de ganar la salida rumbo a la superficie.'
    ]
  },
  {
    id: 'mundial-78',
    numero: '04',
    anio: 'JUNIO 1978',
    titulo: 'Avenida Corrientes · Toque de Queda',
    ubicacion: 'Avenida Corrientes y 9 de Julio · Buenos Aires bajo lluvia',
    sinopsis:
      'Al emerger a la superficie, la ciudad muestra dos caras irreconciliables: banderines celestes y blancos empapados por la lluvia, y un cordón de Ford Falcon verdes bloqueando las esquinas rumbo al Obelisco.',
    arquitectura:
      'Avenida ancha con veredas de baldosas porteñas rotas, persianas metálicas bajas de teatros y librerías, quioscos de diarios cerrados y barricadas militares iluminadas por faros amarillos.',
    narrativaAmbiental: [
      'El Obelisco recortado en el cielo tormentoso con su baliza roja parpadeando entre la niebla.',
      'Gritos lejanos de festejos radiales mezclados con frenadas bruscas y órdenes por altoparlante.',
      'Mesas volcadas frente a una confitería tradicional utilizada como punto de entrega a la prensa extranjera.'
    ],
    objetivos: [
      'Administrar las últimas balas de Ballester-Molina y recurrir al Tramontina para no delatar tu paso.',
      'Neutralizar o eludir al retén del Falcon Verde y las entidades atraídas por los disparos.',
      'Recuperar el dossier de la SIDE y abrir paso hacia la planta de transmisión oficial.'
    ]
  },
  {
    id: 'tv78-mundial',
    numero: '05',
    anio: 'JUNIO 1978',
    titulo: 'Planta de Transmisión TV 78 y Retenes',
    ubicacion: 'Centro de Emisión Oficial y Perímetro Militar · Zona Norte',
    sinopsis:
      'Última etapa del operativo de junio de 1978: infiltrarse a través de los retenes militares bajo lluvia hacia la planta televisiva montada para transmitir el Mundial 78, donde se editan las cintas censuradas y se coordinan las frecuencias oficiales.',
    arquitectura:
      'Explanada exterior con barricadas de hormigón, bolsas de arena y patrullaje de Falcon verde conectada con cabinas de monitoreo CRT en estática, racks metálicos de alta tensión y la sala maestra de emisión.',
    narrativaAmbiental: [
      'Decenas de monitores en blanco y negro reproduciendo estática y fragmentos del partido entre cortes de luz.',
      'Órdenes de censura y listas de cámaras prohibidas pegadas sobre tableros de señal.',
      'Zumbido eléctrico de los transmisores alimentando la presencia de El Ojo Estático en los pasillos.'
    ],
    objetivos: [
      'Atravesar el cordón de retenes militares exteriores aprovechando cobertura, pistola .45 y sigilo.',
      'Recuperar las 3 pruebas documentales repartidas entre el retén, la sala de edición y los transmisores.',
      'Asegurar el envío de la señal final con Morales y sostener la compuerta de la planta.'
    ]
  },
  {
    id: 'plaza-mayo-82',
    numero: '06',
    anio: '1982',
    titulo: 'Plaza de Mayo · Las Rondas y la Vigilia',
    ubicacion: 'Plaza de Mayo y Casa Rosada · Buenos Aires',
    sinopsis:
      'Año 1982. En medio de la crisis por Malvinas y la creciente presión social, las Madres continúan sus rondas semanales alrededor de la Pirámide de Mayo bajo la atenta mirada de los agentes de inteligencia. Martín (o sus notas clandestinas y reliquias como el Sable de San Martín) acompañan la vigilia por la verdad y la democracia.',
    arquitectura:
      'Plaza central con adoquines mojados, bancos de plaza bajo faroles ámbar, la Pirámide de Mayo en el centro y patrullaje de agentes civiles encubiertos.',
    narrativaAmbiental: [
      'Pañuelos blancos pintados en las baldosas y banderas pidiendo la aparición con vida.',
      'Corresponsales extranjeros tomando notas junto a los quioscos de diarios.',
      'El eco lejano de las radios informando sobre el Atlántico Sur y el desgaste del régimen.'
    ],
    objetivos: [
      'Recuperar el Cassette de Mercedes Sosa (Gracias a la Vida) como Huevos de Pascua histórico.',
      'Evitar a los agentes Carancho y eludir las patrullas policiales de la plaza.',
      'Llegar al Cabildo Histórico para asegurar el archivo de las rondas.'
    ]
  },
  {
    id: 'democracia-83',
    numero: '07',
    anio: '10 DIC 1983',
    titulo: 'Avenida de Mayo · El Retorno de la Democracia',
    ubicacion: 'Avenida de Mayo y Congreso · Buenos Aires',
    sinopsis:
      '10 de diciembre de 1983. Asunción del gobierno constitucional de Raúl Alfonsín. Una multitud desborda la Avenida de Mayo bajo el sol de diciembre. Morales entrega el morral con los archivos de Avellaneda, La Plata y TV 78 ante la comisión, rindiendo homenaje al sacrificio de Martín Sosa.',
    arquitectura:
      'Avenida de Mayo colmada de banderas celestes y blancas, balcones con guirnaldas, confiterías abiertas y la fachada del Congreso Nacional iluminada.',
    narrativaAmbiental: [
      'Cientos de miles de ciudadanos abrazados cantando el Preámbulo y canciones patrias.',
      'Diarios matutinos con la histórica placa de portada: "Señores, la democracia ha recuperado la patria".',
      'El Sable Corvo de San Martín exhibido simbólicamente como reliquia recuperada de la libertad.'
    ],
    objetivos: [
      'Recuperar el Sable Corvo de San Martín como segundo Huevo de Pascua histórico.',
      'Recorrer la avenida festejando el fin de la dictadura y asegurando los legajos definitivos.',
      'Completar la gran crónica de la resistencia y abrir el epílogo democrático.'
    ]
  }
];

export const ARCHIVE_DOCUMENTS: ArchiveDocument[] = [
  {
    id: 'doc-ctx-1',
    codigo: 'ANT. 74-009-CR',
    clasificacion: 'CONTEXTO HISTÓRICO · 1974–1975',
    fecha: '18 DE NOVIEMBRE DE 1974',
    origen: 'Comisión Interna · Avellaneda Sur',
    titulo: 'Antecedentes: Primeros Seguimientos y Autos sin Patente',
    contenido:
      'Compañeros de la zona sur informan presencia nocturna de sedanes sin chapa frente a las salidas de turno y editoriales independientes. Desde esta semana toda lista de delegados y boletín sindical se duplicará en subsuelos alternativos para no perder la memoria obrera si clausuran los locales.',
    tieneAudio: true,
    frecuencia: 'Cinta previa · Testimonio de preparación (1974)',
    vozNombre: 'Puck',
    vozRol: 'Enlace Sindical (1974)',
    vozEstilo:
      'Argentine Spanish male union coordinator speaking calmly and cautiously as if recording a clandestine warning memo in 1974',
    bloqueadoPorDefecto: false,
    fasePista: 'Contexto Previo'
  },
  {
    id: 'doc-ctx-2',
    codigo: 'ACT. 76-001-GL',
    clasificacion: 'CONTEXTO HISTÓRICO · VÍSPERAS DEL JUEGO',
    fecha: '24 DE MARZO DE 1976',
    origen: 'Red Clandestina de Tipógrafos',
    titulo: 'El Apagón Radial y el Paso a la Clandestinidad',
    contenido:
      'A las tres de la mañana cortaron las emisiones habituales y las radios pasaron marchas militares y comunicados numerados. Levantamos la pared falsa detrás del depósito textil de Avellaneda y enterramos las matrices viejas. Desde hoy trabajamos de noche, sin encender las luces de calle.',
    tieneAudio: true,
    frecuencia: 'Bitácora fundacional · Marzo de 1976',
    vozNombre: 'Zephyr',
    vozRol: 'Cronista de la Célula',
    vozEstilo:
      'Measured, grave Argentine Spanish narrator recounting the night of March 24, 1976 with quiet historical tension',
    bloqueadoPorDefecto: false,
    fasePista: 'Contexto Previo'
  },
  {
    id: 'doc-ctx-3',
    codigo: 'MEM. 77-003-AV',
    clasificacion: 'CONTEXTO OPERATIVO · FASE 2',
    fecha: '12 DE MARZO DE 1977',
    origen: 'Enlace Avellaneda · Nota de Situación',
    titulo: 'Antes de Entrar: La Imprenta de Calle Pavón',
    contenido:
      'La patota cercó la manzana hace veinte minutos y cortó la luz del galpón superior. Abajo quedaron las planchas de plomo todavía tibias, los volantes recién impresos y la nómina de delegados. Entrá con la linterna justa, evitá disparos innecesarios y bajá hacia los desagües.',
    tieneAudio: true,
    frecuencia: 'Despacho previo a Fase 2 · Avellaneda',
    vozNombre: 'Charon',
    vozRol: 'Coordinador de Enlace',
    vozEstilo:
      'Urgent yet quiet Argentine Spanish operative giving a midnight infiltration briefing before entering a print shop',
    bloqueadoPorDefecto: false,
    fasePista: 'Fase 2 · Imprenta'
  },
  {
    id: 'doc-ctx-4',
    codigo: 'PLAN. 78-041-ZN',
    clasificacion: 'CONTEXTO OPERATIVO · FASE 3',
    fecha: '19 DE MAYO DE 1978',
    origen: 'Croquis Clandestino · Zona Norte',
    titulo: 'Arquitectura del Sótano y Celda A-3',
    contenido:
      'El conducto pluvial desemboca bajo un edificio oficial usado como centro clandestino. Morales fue visto por última vez en la Celda A-3; memorizó toda la cadena de mando. Atención a los cortes eléctricos: cuando caen los fluorescentes, el miedo en el pasillo toma cuerpo físico.',
    tieneAudio: true,
    frecuencia: 'Despacho previo a Fase 3 · Sótano',
    vozNombre: 'Kore',
    vozRol: 'Analista de Red',
    vozEstilo:
      'Serious, precise Argentine Spanish female voice delivering a covert architectural briefing in low tones',
    bloqueadoPorDefecto: false,
    fasePista: 'Fase 3 · Sótano'
  },
  {
    id: 'doc-2',
    codigo: 'CINTA 78-092-AM',
    clasificacion: 'CONTEXTO OPERATIVO · FASE 4',
    fecha: '21 DE JUNIO DE 1978',
    origen: 'Frecuencia Policial · Radioenlace Centro',
    titulo: 'Interceptación: Operativo Cerrojo en Avenida Corrientes',
    contenido:
      'Móvil tres a base: cortamos tránsito en Corrientes y Uruguay por lluvia fuerte y corte de fase en alumbrado público. Se observa silueta cruzando frente a los teatros. No responde a la voz de alto. Solicitamos cierre de boca del Subte B y refuerzo del Falcon verde en el Obelisco. Cambio.',
    tieneAudio: true,
    frecuencia: '1190 kHz AM · Cinta interceptada antes de Fase 4',
    vozNombre: 'Fenrir',
    vozRol: 'Operador Móvil 3 (Radioenlace)',
    vozEstilo:
      'Tense Argentine Spanish night patrol officer speaking urgently over a 1978 police radio channel in clear Rioplatense pronunciation',
    bloqueadoPorDefecto: false,
    fasePista: 'Fase 4 · Av. Corrientes'
  },
  {
    id: 'doc-1',
    codigo: 'EXP. 77-014-AV',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 2',
    fecha: '14 DE MARZO DE 1977',
    origen: 'Sección Operaciones · Zona Sur',
    titulo: 'Acta de Allanamiento en Taller Tipográfico Clandestino',
    contenido:
      'Siendo las 02:40 hs se procedió al ingreso en el galpón de calle Pavón. Se halló una prensa operativa oculta detrás de tabique falso, cuarenta kilos de papel obra y matrices de plomo con consignas por la restitución constitucional. El personal técnico del local logró evacuar parte del material por los conductos pluviales antes del cerco.',
    tieneAudio: true,
    frecuencia: 'Legajo recuperado · Papel obra mecanografiado',
    vozNombre: 'Charon',
    vozRol: 'Archivista de la Resistencia',
    vozEstilo:
      'Argentine Spanish male narrator reading a classified 1977 police raid document aloud slowly, clearly, and with sober documentary gravity',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 2 · Imprenta',
    pistaUbicacion: 'Recuperá las Planchas de Imprenta o los Volantes Clandestinos en la Fase 2 (Imprenta).'
  },
  {
    id: 'doc-lock-2',
    codigo: 'NOM. 77-088-FS',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 2',
    fecha: '15 DE MARZO DE 1977',
    origen: 'Registro Oculto · Bobinas de Papel',
    titulo: 'Nómina Secreta de Delegados y Móviles sin Patente',
    contenido:
      'Cuaderno manuscrito con fechas exactas de doce secuestros fabriles en Lanús, Avellaneda y Berazategui. Incluye patentes adulteradas de tres Ford Falcon asignados a la zona sur y los nombres de los sobrevivientes que lograron avisar a tiempo a las familias.',
    tieneAudio: true,
    frecuencia: 'Transcripción manuscrita · Tinta azul',
    vozNombre: 'Puck',
    vozRol: 'Tipógrafo Clandestino',
    vozEstilo:
      'Focused, steady Argentine Spanish narrator reading names and dates from an underground factory notebook carefully',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 2 · Imprenta',
    pistaUbicacion: 'Encontrá la Nómina de Delegados Fabriles en el ala derecha de la Fase 2 (Imprenta).'
  },
  {
    id: 'doc-3',
    codigo: 'INF. 79-203-SM',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 3',
    fecha: '08 DE NOVIEMBRE DE 1979',
    origen: 'Informe Interno de Guardia Nocturna',
    titulo: 'Anomalías Sensoriales en Subsuelos de Detención',
    contenido:
      'Se deja constancia que tres integrantes de guardia nocturna reportaron fallas simultáneas en linternas, zumbido constante en aparatos telefónicos desconectados y percepción de figuras inmóviles en los pasillos sin registro físico. Se recomienda rotación inmediata del personal y reemplazo de tubos fluorescentes.',
    tieneAudio: true,
    frecuencia: 'Registro magnetofónico · Cinta 1/4 pulgada',
    vozNombre: 'Kore',
    vozRol: 'Médica de Guardia Nocturna',
    vozEstilo:
      'Calm yet unsettled Argentine Spanish female medical officer reading a confidential nocturnal incident report clearly and evenly',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 3 · Sótano',
    pistaUbicacion: 'Recuperá el Libro de Actas del Sótano dentro de la Fase 3 (Sótano Clandestino).'
  },
  {
    id: 'doc-lock-4',
    codigo: 'TEST. 78-114-A3',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 3',
    fecha: '16 DE JUNIO DE 1978',
    origen: 'Declaración Clandestina · Ex Detenido',
    titulo: 'Testimonio Grabado de Morales tras Salir de Celda A-3',
    contenido:
      'Estuve veintiún días vendado en el subsuelo escuchando los motores arriba y la radio con los goles del Mundial para tapar los gritos. Memoricé cada apellido, cada rango y la chapa del sótano porque sabía que alguien de la imprenta iba a bajar a buscarnos. Que no nos borren el nombre.',
    tieneAudio: true,
    frecuencia: 'Cinta casera · Testimonio de sobreviviente',
    vozNombre: 'Charon',
    vozRol: 'Compañero Morales (Celda A-3)',
    vozEstilo:
      'Exhausted yet resolute Argentine Spanish survivor speaking softly and clearly into a tape recorder after escaping detention',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 3 · Sótano',
    pistaUbicacion: 'Rescatá al Compañero Morales en la Celda A-3 durante la Fase 3 (Sótano Clandestino).'
  },
  {
    id: 'doc-lock-5',
    codigo: 'CABLE 78-310-EX',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 4',
    fecha: '23 DE JUNIO DE 1978',
    origen: 'Red Clandestina · Confitería Segura',
    titulo: 'Despacho Filtrado a Prensa Extranjera: El Peso de la Verdad',
    contenido:
      'Entregado bajo lluvia en Avenida Corrientes a dos cuadras del Obelisco. El dossier incluye fotografías de retenes ilegales, las actas del sótano y el testimonio de Morales. Cada verdad que cruza la frontera rompe el cerco de la censura y demuestra que la resistencia sigue viva hacia la democracia.',
    tieneAudio: true,
    frecuencia: 'Transmisión externa · Archivo de Prensa 1978–1981',
    vozNombre: 'Zephyr',
    vozRol: 'Enlace de Prensa Internacional',
    vozEstilo:
      'Determined, steady Argentine Spanish narrator reading an underground democratic dispatch with warmth, clarity, and conviction',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 4 · Av. Corrientes',
    pistaUbicacion: 'Recuperá el Dossier SIDE de Prensa Extranjera en la Fase 4 (Avenida Corrientes).'
  },
  {
    id: 'doc-ctx-5',
    codigo: 'MEM. 78-099-TV',
    clasificacion: 'CONTEXTO OPERATIVO · FASE 5',
    fecha: '22 DE JUNIO DE 1978',
    origen: 'Enlace Técnico · Planta TV 78',
    titulo: 'Cadena Oficial del Mundial 78 y Perímetro de Retenes',
    contenido:
      'Desde la planta de transmisión de Zona Norte salen las señales internacionales del campeonato mientras dos anillos de retenes militares cierran los accesos bajo lluvia. Adentro quedaron cintas maestras sin emitir y los registros de frecuencias que prueban la censura simultánea al torneo.',
    tieneAudio: true,
    frecuencia: 'Despacho previo a Fase 5 · TV 78 Mundial',
    vozNombre: 'Puck',
    vozRol: 'Operador Técnico Filtrado',
    vozEstilo:
      'Urgent Argentine Spanish broadcast technician explaining security roadblocks and hidden TV tapes inside the 1978 World Cup station',
    bloqueadoPorDefecto: false,
    fasePista: 'Fase 5 · TV 78 Mundial'
  },
  {
    id: 'doc-lock-6',
    codigo: 'TRAS. 78-067-VD',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 3',
    fecha: '20 DE MAYO DE 1978',
    origen: 'Archivo de Subsuelo · Oficina Central',
    titulo: 'Planilla de Traslados Nocturnos sin Registro Judicial',
    contenido:
      'Hoja mecanografiada con sellos de guardia nocturna donde figuran dieciocho traslados realizados en camiones cubiertos durante madrugadas de llovizna. Ninguno cuenta con expediente judicial ni notificación a familiares; al margen se anota el reemplazo urgente de lámparas en el corredor norte.',
    tieneAudio: true,
    frecuencia: 'Documento rescatado · Sótano (Prueba 2)',
    vozNombre: 'Charon',
    vozRol: 'Archivista de Derechos Humanos',
    vozEstilo:
      'Grave, steady Argentine Spanish narrator reading a secret nocturnal detainee transfer sheet with quiet solemnity',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 3 · Sótano',
    pistaUbicacion: 'Encontrá la Nómina de Traslados Nocturnos en el ala superior del Sótano (Fase 3).'
  },
  {
    id: 'doc-lock-7',
    codigo: 'TV78. 78-104-CM',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 5',
    fecha: '24 DE JUNIO DE 1978',
    origen: 'Sala de Edición · Planta TV 78',
    titulo: 'Directiva de Corte de Imagen en Transmisión Oficial',
    contenido:
      'Memorándum confidencial dirigido a los directores de cámaras del Mundial 78: ante cualquier columna de familiares, apagón barrial o presencia de móviles no identificados fuera del estadio, conmutar de inmediato a plano cerrado de tribunas o repetición de jugadas.',
    tieneAudio: true,
    frecuencia: 'Cinta de cabina · Control TV 78',
    vozNombre: 'Kore',
    vozRol: 'Editora de Archivo Televisivo',
    vozEstilo:
      'Clear, crisp Argentine Spanish female voice reading a confidential 1978 television broadcast censorship directive',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 5 · TV 78 Mundial',
    pistaUbicacion: 'Recuperá la Cinta Maestra de Censura TV 78 en la sala de edición de la Fase 5.'
  },
  {
    id: 'doc-lock-8',
    codigo: 'RET. 78-219-RM',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 5',
    fecha: '25 DE JUNIO DE 1978',
    origen: 'Puesto de Control Exterior · Zona Norte',
    titulo: 'Orden de Operaciones y Retenes Durante la Final',
    contenido:
      'Instrucciones escritas para los puestos militares alrededor de la planta transmisora: mantener dos líneas de barricadas, detener cualquier vehículo civil sin oblea especial y autorizar fuego ante intentos de aproximación al edificio de transmisores durante el partido decisivo.',
    tieneAudio: true,
    frecuencia: 'Parte de retén · Copiado en campaña',
    vozNombre: 'Fenrir',
    vozRol: 'Oficial de Perímetro (Archivo)',
    vozEstilo:
      'Dry, authoritarian Argentine Spanish officer reading military checkpoint orders from June 1978',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 5 · TV 78 Mundial',
    pistaUbicacion: 'Recuperá la Planilla de Retenes del Perímetro en la zona exterior de la Fase 5.'
  },
  {
    id: 'doc-lock-9',
    codigo: 'EMIS. 78-402-OP',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 5',
    fecha: '25 DE JUNIO DE 1978',
    origen: 'Consola de Transmisores · Red Clandestina',
    titulo: 'Registro de Frecuencias y Parte de Emisión Democrática',
    contenido:
      'Con las matrices de Avellaneda, las actas del sótano y las cintas de TV 78 ya fuera de peligro, los enlaces lograron inyectar testimonios breves en las bandas auxiliares antes de evacuar la planta. La máscara del campeonato quedó rota ante las agencias internacionales.',
    tieneAudio: true,
    frecuencia: 'Registro maestro · Consola de transmisión',
    vozNombre: 'Zephyr',
    vozRol: 'Enlace Final de la Resistencia',
    vozEstilo:
      'Resolute, hopeful Argentine Spanish narrator reading the closing resistance broadcast log clearly and with emotional weight',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 5 · TV 78 Mundial',
    pistaUbicacion: 'Recuperá el Registro de Frecuencias de Emisión en la consola sur de la Fase 5.'
  },
  {
    id: 'doc-epilogo-1',
    codigo: 'FIN. 78-501-MS',
    clasificacion: 'EPÍLOGO · DESBLOQUEADO AL COMPLETAR FASE 5',
    fecha: '25 DE JUNIO DE 1978 · 04:12 HS',
    origen: 'Cabina Auxiliar de Transmisores · Planta TV 78',
    titulo: 'Última Señal de Martín Sosa Antes de la Brecha',
    contenido:
      'Si alguien recibe esta banda... Morales ya cruzó el desagüe con el morral completo y las planillas del sótano. Tengo la compuerta trabada con la barra de hierro, pero están cortando la cerradura con soplete. Lucía, no me alcanzaron las piernas para volver, pero nuestra imprenta no fue en vano: la señal ya salió del país. Cuiden la memoria cuando vuelva la luz.',
    tieneAudio: true,
    frecuencia: 'Banda auxiliar 7.420 MHz · Grabación póstuma',
    vozNombre: 'Charon',
    vozRol: 'Martín Sosa (Último Registro)',
    vozEstilo:
      'Wounded, breathless, deeply emotional Argentine Spanish operative speaking softly with solemn resolve and tragic peace before sacrificing himself',
    bloqueadoPorDefecto: true,
    fasePista: 'Epílogo · Democracia 1983',
    pistaUbicacion: 'Completá la Fase 5 (Planta TV 78) para desbloquear el epílogo de Martín Sosa.'
  },
  {
    id: 'doc-epilogo-2',
    codigo: 'DEM. 83-010-AR',
    clasificacion: 'EPÍLOGO · DESBLOQUEADO AL COMPLETAR FASE 5',
    fecha: '10 DE DICIEMBRE DE 1983',
    origen: 'Comisión Nacional de Archivos · Buenos Aires',
    titulo: 'Apertura de Legajos en Democracia: El Morral de Avellaneda',
    contenido:
      'En la primera jornada de gobierno constitucional quedaron incorporadas las planchas tipográficas de Avellaneda, las actas de traslado de 1978 y las cintas de censura de TV 78 entregadas por el testigo Morales. Se deja constancia histórica de la caída de Martín Sosa en la planta transmisora: su vida se apagó aquella noche de lluvia, pero su entrega abrió las puertas del juicio, la verdad y la democracia.',
    tieneAudio: true,
    frecuencia: 'Registro público · Primer día democrático (1983)',
    vozNombre: 'Zephyr',
    vozRol: 'Morales y Archivo de la Democracia',
    vozEstilo:
      'Warm, luminous, deeply respectful Argentine Spanish narrator reading the 1983 democratic restoration record with emotional gravitas and hope',
    bloqueadoPorDefecto: true,
    fasePista: 'Epílogo · Democracia 1983',
    pistaUbicacion: 'Completá la Fase 5 (Planta TV 78) para desbloquear la crónica democrática de 1983.'
  },
  // NOTAS HISTÓRICAS DE SOLO TEXTO (HECHOS REALES DE LA DICTADURA 1976–1983)
  {
    id: 'nota-hist-lapices',
    codigo: 'MEM. 76-016-LP',
    clasificacion: 'NOTA HISTÓRICA · SOLO TEXTO',
    fecha: '16 DE SEPTIEMBRE DE 1976',
    origen: 'La Plata · Crónica de la Noche de los Lápices',
    titulo: 'La Noche de los Lápices y el Boleto Estudiantil Secundario',
    contenido:
      'Entre el 16 y el 21 de septiembre de 1976, grupos de tareas de la Policía de la Provincia de Buenos Aires secuestraron en La Plata a diez estudiantes secundarios de entre 16 y 18 años que habían participado en las marchas por el Boleto Estudiantil Secundario. Claudio de Acha, María Clara Ciocchini, María Claudia Falcone, Francisco López Muntaner, Daniel Racero y Horacio Ungaro permanecen desaparecidos tras su cautiverio en Arana y el Pozo de Banfield; Gustavo Calotti, Pablo Díaz, Patricia Miranda y Emilce Moler lograron sobrevivir y testimoniar en el Juicio a las Juntas en 1985.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Nota documental escrita · Sin locución',
    vozNombre: 'Charon',
    vozRol: 'Nota Histórica',
    vozEstilo: '',
    bloqueadoPorDefecto: false,
    fasePista: 'Crónicas Históricas (1976–1983)'
  },
  {
    id: 'nota-hist-madres',
    codigo: 'MEM. 77-030-PM',
    clasificacion: 'NOTA HISTÓRICA · SOLO TEXTO',
    fecha: '30 DE ABRIL DE 1977',
    origen: 'Plaza de Mayo · Primeras Rondas',
    titulo: 'Los Pañuelos Blancos y las Rondas de las Madres de Plaza de Mayo',
    contenido:
      'Catorce madres encabezadas por Azucena Villaflor se reunieron un sábado de abril frente a la Casa Rosada para exigir respuestas por sus hijos desaparecidos. Cuando la policía les ordenó circular porque regía el estado de sitio y estaba prohibido detenerse en grupo, empezaron a caminar de a dos alrededor de la Pirámide de Mayo. Para reconocerse entre la multitud llevaron pañales de tela blanca atados a la cabeza. En diciembre de 1977, tras la infiltración de Alfredo Astiz en la Iglesia de la Santa Cruz, Azucena Villaflor, Esther Ballestrino, María Ponce y las monjas francesas Alice Domon y Léonie Duquet fueron secuestradas.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Nota documental escrita · Sin locución',
    vozNombre: 'Kore',
    vozRol: 'Nota Histórica',
    vozEstilo: '',
    bloqueadoPorDefecto: false,
    fasePista: 'Crónicas Históricas (1976–1983)'
  },
  {
    id: 'nota-hist-walsh',
    codigo: 'MEM. 77-024-RW',
    clasificacion: 'NOTA HISTÓRICA · SOLO TEXTO',
    fecha: '24–25 DE MARZO DE 1977',
    origen: 'Buenos Aires · Carta Abierta a la Junta Militar',
    titulo: 'Rodolfo Walsh: La Carta Abierta Distribuida a Mano',
    contenido:
      'Al cumplirse el primer aniversario del golpe, el periodista y escritor Rodolfo Walsh terminó de mecanografiar su "Carta Abierta de un Escritor a la Junta Militar", donde denunciaba con cifras y nombres quince mil desaparecidos, diez mil presos y el plan económico detrás del terror. Sin acceso a ningún diario ni imprenta comercial, repartió las copias por correo y buzones de redacciones extranjeras. Al mediodía del 25 de marzo de 1977 fue emboscado en el cruce de San Juan y Entre Ríos por un grupo de tareas de la ESMA; sus últimos textos desaparecieron junto con él.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Nota documental escrita · Sin locución',
    vozNombre: 'Charon',
    vozRol: 'Nota Histórica',
    vozEstilo: '',
    bloqueadoPorDefecto: false,
    fasePista: 'Crónicas Históricas (1976–1983)'
  },
  {
    id: 'nota-hist-libros',
    codigo: 'MEM. 80-026-CE',
    clasificacion: 'NOTA HISTÓRICA · SOLO TEXTO',
    fecha: '26 DE JUNIO DE 1980',
    origen: 'Sarandí, Avellaneda · Operación Claridad',
    titulo: 'La Censura Cultural y la Quema de Libros en Avellaneda',
    contenido:
      'Bajo la llamada Operación Claridad se confeccionaron listas negras de docentes, músicos, periodistas y editoriales. Libros universitarios, poemarios, historietas e incluso cuentos infantiles como "La torre de cubos" de Laura Devetach o "Un elefante ocupa mucho espacio" de Elsa Bornemann fueron prohibidos por decreto. El punto más extremo ocurrió en un terreno baldío de Sarandí, partido de Avellaneda, donde fuerzas policiales quemaron alrededor de un millón y medio de libros incautados de los depósitos del Centro Editor de América Latina dirigido por Boris Spivacow.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Nota documental escrita · Sin locución',
    vozNombre: 'Puck',
    vozRol: 'Nota Histórica',
    vozEstilo: '',
    bloqueadoPorDefecto: false,
    fasePista: 'Crónicas Históricas (1976–1983)'
  },
  {
    id: 'nota-hist-abuelas',
    codigo: 'MEM. 77-102-AB',
    clasificacion: 'NOTA HISTÓRICA · SOLO TEXTO',
    fecha: 'OCTUBRE DE 1977 – 1983',
    origen: 'Red de Búsqueda · Identidad y Memoria',
    titulo: 'Las Abuelas y la Búsqueda de los Nietos Nacidos en Cautiverio',
    contenido:
      'Decenas de mujeres embarazadas fueron mantenidas con vida en maternidades clandestinas de centros como la ESMA, Campo de Mayo o el Pozo de Banfield hasta dar a luz, momento en que sus hijos eran apropiados y anotados con identidades falsas. Las Abuelas de Plaza de Mayo comenzaron a rastrear juzgados, casas cuna y barrios sin más pistas que una fecha probable de parto. Su impulso llevó a desarrollar en los años ochenta el Índice de Abuelidad genético, que permitió comprobar parentescos sin la presencia de los padres y restituir la identidad de más de ciento treinta nietos.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Nota documental escrita · Sin locución',
    vozNombre: 'Zephyr',
    vozRol: 'Nota Histórica',
    vozEstilo: '',
    bloqueadoPorDefecto: false,
    fasePista: 'Crónicas Históricas (1976–1983)'
  },
  {
    id: 'doc-lap-1',
    codigo: 'EST. 76-101-LP',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 1',
    fecha: '15 DE SEPTIEMBRE DE 1976',
    origen: 'Centros de Estudiantes · La Plata',
    titulo: 'Petitorio por el Boleto Estudiantil Secundario (La Plata)',
    contenido:
      'Pliego original con cientos de firmas de alumnos de colegios secundarios platenses solicitando la continuidad del Boleto Estudiantil Secundario ante la intervención de transporte. El documento confirma que la movilización era pública, pacífica y estudiantil, contradiciendo los informes de inteligencia usados para justificar los secuestros de la noche siguiente.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Documento recuperado en Fase 1 · Solo texto',
    vozNombre: 'Charon',
    vozRol: 'Nota Documental',
    vozEstilo: '',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 1 · Noche de los Lápices',
    pistaUbicacion: 'Recuperá el Petitorio del Boleto Estudiantil en la Fase 1 (La Noche de los Lápices).'
  },
  {
    id: 'doc-lap-2',
    codigo: 'EST. 76-102-BA',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 1',
    fecha: '16 DE SEPTIEMBRE DE 1976',
    origen: 'Escuela de Bellas Artes y Normal N° 3 · La Plata',
    titulo: 'Credenciales Escolares y Cuadernos Hallados en la Vereda',
    contenido:
      'Libretas de calificaciones, lápices de dibujo y credenciales del Boleto Estudiantil recogidos frente al portón lateral después de que móviles civiles sin patente cerraran la cuadra entre las dos y las cuatro de la madrugada. Martín Sosa guardó estos carnets en su morral para evitar que negaran la identidad de los jóvenes secuestrados.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Documento recuperado en Fase 1 · Solo texto',
    vozNombre: 'Kore',
    vozRol: 'Nota Documental',
    vozEstilo: '',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 1 · Noche de los Lápices',
    pistaUbicacion: 'Encontrá las Credenciales y Cuadernos Escolares en la Fase 1 (La Noche de los Lápices).'
  },
  {
    id: 'doc-lap-3',
    codigo: 'EST. 76-103-D74',
    clasificacion: 'CLASIFICADO · DESBLOQUEADO EN FASE 1',
    fecha: '17 DE SEPTIEMBRE DE 1976',
    origen: 'Enlace Estudiantil · Diagonal 74',
    titulo: 'Croquis Nocturno de Retenes y Esquinas Seguras en La Plata',
    contenido:
      'Plano trazado a lápiz sobre papel cuadriculado escolar señalando los puntos de bloqueo alrededor de Plaza Moreno y las bocacalles oscuras para evacuar hacia Avellaneda. Al reverso figura una breve nota dirigida a las familias: "Si mañana no volvemos a clase, busquen nuestros nombres en los hospitales y comisarías; no nos callaron por miedo."',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Documento recuperado en Fase 1 · Solo texto',
    vozNombre: 'Puck',
    vozRol: 'Nota Documental',
    vozEstilo: '',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 1 · Noche de los Lápices',
    pistaUbicacion: 'Recuperá la Lista de Esquinas Cerradas en la Fase 1 (La Noche de los Lápices).'
  },
  {
    id: 'nota-hist-malvinas',
    codigo: 'MEM. 82-004-MLV',
    clasificacion: 'NOTA HISTÓRICA · SOLO TEXTO',
    fecha: '2 DE ABRIL – 14 DE JUNIO DE 1982',
    origen: 'Atlántico Sur y Plaza de Mayo · Conflicto de Malvinas',
    titulo: 'La Guerra de Malvinas y el Desgaste Final de la Dictadura',
    contenido:
      'Ante una profunda crisis económica y social con masivas protestas obreras, la Junta Militar ordenó el desembarco en las Islas Malvinas el 2 de abril de 1982. La movilización popular inicial fue manipulada por el aparato oficial para desviar el reclamo por los derechos humanos, pero tras la rendición del 14 de junio de 1982 y la revelación de las condiciones sufridas por los soldados conscriptos, el régimen quedó políticamente sepultado, acelerando la transición democrática que culminaría en diciembre de 1983.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Nota documental escrita · Sin locución',
    vozNombre: 'Zephyr',
    vozRol: 'Nota Histórica',
    vozEstilo: '',
    bloqueadoPorDefecto: false,
    fasePista: 'Crónicas Históricas (1976–1983)'
  },
  {
    id: 'doc-easter-sosa',
    codigo: 'EGG. 82-001-MS',
    clasificacion: 'HUEVO DE PASCUA · REFERENCIA CULTURAL',
    fecha: 'JUNIO DE 1982',
    origen: 'Confitería de Avenida Corrientes / Plaza de Mayo',
    titulo: 'Huevo de Pascua I: El Cassette de Mercedes Sosa ("Gracias a la Vida")',
    contenido:
      'Cinta de audio clandestina recuperada en un viejo tocadiscos portátil en la Fase 6. Contiene la grabación de Mercedes Sosa interpretando "Gracias a la Vida" en el exilio europeo. Al escucharla, la paranoia desciende un 40% y se desbloquea el reconocimiento cultural "Cantora de la Resistencia", rindiendo tributo a la voz que desafió la censura y abrazó el retorno a la democracia.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Reliquia cultural rescatada · Huevo de Pascua',
    vozNombre: 'Kore',
    vozRol: 'Huevo de Pascua',
    vozEstilo: '',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 6 · Plaza de Mayo',
    pistaUbicacion: 'Encontrá el Cassette de Mercedes Sosa en la Fase 6 (Plaza de Mayo).'
  },
  {
    id: 'doc-easter-sable',
    codigo: 'EGG. 83-002-SM',
    clasificacion: 'HUEVO DE PASCUA · RELIQUIA PATRIA',
    fecha: '10 DE DICIEMBRE DE 1983',
    origen: 'Cabildo de Buenos Aires · Avenida de Mayo',
    titulo: 'Huevo de Pascua II: El Sable Corvo del General San Martín',
    contenido:
      'Réplica simbólica del sable corvo del Libertador General Don José de San Martín ocultada durante los años oscuros para recordar que las armas de la Nación jamás deben volverse contra su pueblo. Al recuperarla en la Fase 7, el Cuchillo Tramontina y la Ballester-Molina adquieren temple patriótico y resistencia absoluta frente a cualquier amenaza.',
    tieneAudio: false,
    esNotaHistorica: true,
    frecuencia: 'Reliquia histórica rescatada · Huevo de Pascua',
    vozNombre: 'Charon',
    vozRol: 'Huevo de Pascua',
    vozEstilo: '',
    bloqueadoPorDefecto: true,
    fasePista: 'Fase 7 · Democracia 1983',
    pistaUbicacion: 'Encontrá el Sable Corvo de San Martín en la Fase 7 (Avenida de Mayo).'
  }
];
