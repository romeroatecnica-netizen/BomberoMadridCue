import { Question } from '../types';

export const QUESTIONS: Question[] = [
  // =========================================================================
  // BLOQUE 1: ORGANIZACIÓN MADRID (16 preguntas)
  // =========================================================================
  {
    id: 'org-01',
    scope: 'ayuntamiento',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Ley 22/2006 de Capitalidad',
    prompt:
      'Según la Ley 22/2006, de 4 de julio, de Capitalidad y de Régimen Especial de Madrid, ¿a qué órgano corresponde aprobar los proyectos de ordenanzas y reglamentos del Ayuntamiento de Madrid?',
    options: [
      'Al Pleno del Ayuntamiento de Madrid',
      'A la Junta de Gobierno de la Ciudad de Madrid',
      'Al Alcalde mediante decreto de alcaldía',
      'A la Comisión Especial de Sugerencias y Reclamaciones',
    ],
    correctIndex: 1,
    explanation:
      'Conforme al artículo 17.1.a) de la Ley 22/2006, corresponde a la Junta de Gobierno aprobar los proyectos de ordenanzas y de reglamentos (salvo los orgánicos del Pleno), mientras que la aprobación definitiva corresponde al Pleno.',
  },
  {
    id: 'org-02',
    scope: 'ayuntamiento',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Reglamento Bomberos Ayto. Madrid',
    prompt:
      'En el Cuerpo de Bomberos del Ayuntamiento de Madrid, ¿cómo se estructura su escala técnica o de mando tras la escala ejecutiva?',
    options: [
      'Inspector, Subinspector, Oficial, Suboficial, Sargento y Cabo',
      'Comisario General, Subcomisario, Intendente y Cabo',
      'Director Operativo, Jefe de Guardia y Bombero Especialista únicamente',
      'Subdirector General, Jefe de Sector y Oficial de Distrito',
    ],
    correctIndex: 0,
    explanation:
      'En el Cuerpo de Bomberos del Ayuntamiento de Madrid las categorías se articulan en Inspector, Subinspector, Oficial, Suboficial, Sargento, Cabo y Bombero (además de la rama especialista/conductor según convocatoria).',
  },
  {
    id: 'org-03',
    scope: 'comunidad',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Ley 1/1983 CM y ASEM 112',
    prompt:
      'En la Comunidad de Madrid, ¿qué organismo autónomo adscrito a la consejería competente integra la gestión coordinada del Cuerpo de Bomberos autonómico, el Centro 112 y Protección Civil?',
    options: [
      'La Agencia de Seguridad y Emergencias Madrid 112 (ASEM 112)',
      'El Consorcio Regional de Extinción Local (CREL)',
      'La Dirección General de Urbanismo y Bomberos de Madrid',
      'El Servicio Mancomunado de Emergencias del Henares',
    ],
    correctIndex: 0,
    explanation:
      'La Agencia de Seguridad y Emergencias Madrid 112 (ASEM 112) agrupa los servicios autonómicos de seguridad y emergencias, incluyendo el Cuerpo de Bomberos de la Comunidad de Madrid y el Centro de Atención de Llamadas de Urgencia 112.',
  },
  {
    id: 'org-04',
    scope: 'comunidad',
    block: 'organizacion',
    difficulty: 1,
    refTag: 'Estatuto de Autonomía CM',
    prompt:
      'Según el Estatuto de Autonomía de la Comunidad de Madrid (LO 3/1983), ¿cuáles son las instituciones de autogobierno de la Comunidad de Madrid?',
    options: [
      'La Asamblea, el Gobierno y el Presidente de la Comunidad',
      'El Parlamento Regional, el Consejo Consultivo y el Alcalde Mayor',
      'La Diputación Provincial de Madrid y el Consejo de Gobierno',
      'Las Cortes Madrileñas y la Junta Metropolitana',
    ],
    correctIndex: 0,
    explanation:
      'El artículo 8 del Estatuto de Autonomía de la Comunidad de Madrid establece que los poderes de la Comunidad se ejercen a través de sus instituciones de autogobierno: la Asamblea, el Gobierno y el Presidente de la Comunidad.',
  },
  {
    id: 'org-05',
    scope: 'ayuntamiento',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Distritos de Madrid',
    prompt:
      '¿En cuántos distritos administrativos se divide actualmente el término municipal de la ciudad de Madrid para la organización territorial y operativa de los servicios municipales?',
    options: ['18 distritos', '21 distritos', '24 distritos', '15 distritos'],
    correctIndex: 1,
    explanation:
      'El municipio de Madrid está dividido en 21 distritos (desde Centro hasta Barajas), referencia habitual en el callejero y organización territorial de los parques de bomberos municipales.',
  },
  {
    id: 'org-06',
    scope: 'comunidad',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Texto Refundido Bomberos CM',
    prompt:
      'En el ámbito de la Comunidad de Madrid, ¿a partir de qué población es obligatoria la prestación del servicio de prevención y extinción de incendios por parte de los municipios si no existe dispensa o convenio?',
    options: [
      'Municipios con población superior a 5.000 habitantes',
      'Municipios con población superior a 20.000 habitantes',
      'Municipios con población superior a 50.000 habitantes',
      'Únicamente municipios de más de 100.000 habitantes',
    ],
    correctIndex: 1,
    explanation:
      'Tanto la Ley 7/1985 Reguladora de las Bases del Régimen Local (art. 26.1.c) como la normativa autonómica madrileña fijan el umbral de 20.000 habitantes para la obligatoriedad del servicio de prevención y extinción de incendios, sin perjuicio de convenios con la Comunidad de Madrid.',
  },
  {
    id: 'org-07',
    scope: 'ambos',
    block: 'organizacion',
    difficulty: 1,
    refTag: 'Constitución Española 1978',
    prompt:
      'Según el artículo 103.1 de la Constitución Española, ¿con qué principios actúa la Administración Pública al servir con objetividad los intereses generales?',
    options: [
      'Eficacia, jerarquía, descentralización, desconcentración y coordinación',
      'Autonomía financiera, subsidiariedad y reserva reglamentaria',
      'Proporcionalidad penal, inamovilidad absoluta y secreto',
      'Centralización orgánica, oportunidad política y discrecionalidad plena',
    ],
    correctIndex: 0,
    explanation:
      'El artículo 103.1 CE enumera literalmente los principios de eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho.',
  },
  {
    id: 'org-08',
    scope: 'ayuntamiento',
    block: 'organizacion',
    difficulty: 3,
    refTag: 'Ley 22/2006 Art. 14',
    prompt:
      'En el Ayuntamiento de Madrid, ¿qué órgano ostenta la jefatura superior de todo el personal municipal y de la Policía Municipal y Bomberos dentro del ámbito de competencias del Alcalde?',
    options: [
      'El Interventor General',
      'El Alcalde de Madrid',
      'El Presidente del Pleno en todo caso',
      'El Delegado del Gobierno en Madrid',
    ],
    correctIndex: 1,
    explanation:
      'El Alcalde dirige la política, el gobierno y la administración municipal y ejerce la superior dirección del personal al servicio de la Administración municipal, pudiendo delegar en la Junta de Gobierno o concejales delegados del área de seguridad.',
  },
  {
    id: 'org-09',
    scope: 'comunidad',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Plan INFOMA CM',
    prompt:
      '¿Qué siglas identifican al Plan Especial de Protección Civil de Emergencia por Incendios Forestales de la Comunidad de Madrid?',
    options: ['PLATERCAM', 'INFOMA', 'PROCAMFOR', 'FUEGOMAD'],
    correctIndex: 1,
    explanation:
      'El Plan de Protección Civil de Emergencia por Incendios Forestales en la Comunidad de Madrid se denomina INFOMA, mientras que el Plan Territorial de Protección Civil de carácter general es el PLATERCAM.',
  },
  {
    id: 'org-10',
    scope: 'ambos',
    block: 'organizacion',
    difficulty: 1,
    refTag: 'TREBEP RDL 5/2015',
    prompt:
      'Según el Texto Refundido del Estatuto Básico del Empleado Público (TREBEP), el acceso al empleo público y la carrera se rigen por los principios constitucionales de:',
    options: [
      'Igualdad, mérito y capacidad',
      'Antigüedad, rotación y libre designación universal',
      'Proximidad territorial, preferencia sindical y turno cerrado',
      'Confianza política, discrecionalidad técnica y permanencia',
    ],
    correctIndex: 0,
    explanation:
      'El artículo 55.1 del TREBEP consagra los principios constitucionales de igualdad, mérito y capacidad, junto con los de publicidad, transparencia, imparcialidad e independencia técnica de los órganos de selección.',
  },
  {
    id: 'org-11',
    scope: 'comunidad',
    block: 'organizacion',
    difficulty: 3,
    refTag: 'Ley 17/2015 Sistema Nacional PC',
    prompt:
      'Según la Ley 17/2015 del Sistema Nacional de Protección Civil, ¿quién declara la situación de emergencia de interés nacional (nivel 3) cuando una catástrofe supera las capacidades autonómicas?',
    options: [
      'El Presidente de la Comunidad Autónoma por decreto',
      'El Ministro del Interior, por propia iniciativa o a instancia de la Comunidad Autónoma o Delegado del Gobierno',
      'El Jefe del Cuerpo de Bomberos más próximo al siniestro',
      'El Pleno de la Asamblea de Madrid por mayoría absoluta',
    ],
    correctIndex: 1,
    explanation:
      'El artículo 29 de la Ley 17/2015 atribuye al Ministro del Interior la declaración de emergencia de interés nacional, asumiendo la dirección y coordinación de las actuaciones.',
  },
  {
    id: 'org-12',
    scope: 'ayuntamiento',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'PEMAM Ayuntamiento Madrid',
    prompt:
      '¿Cómo se denomina el Plan Territorial de Emergencia Municipal del Ayuntamiento de Madrid que coordina los servicios municipales (Bomberos, SAMUR-PC, Policía Municipal) ante emergencias graves?',
    options: ['PEMAM', 'PLATERCAM', 'PAM-112', 'PISAM'],
    correctIndex: 0,
    explanation:
      'El PEMAM es el Plan Territorial de Emergencia Municipal del Ayuntamiento de Madrid, activado en niveles 0, 1 o 2 según la gravedad antes de una eventual dirección autonómica bajo el PLATERCAM.',
  },
  {
    id: 'org-13',
    scope: 'ambos',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Ley 39/2015 LPACAP',
    prompt:
      'De acuerdo con la Ley 39/2015 del Procedimiento Administrativo Común, cuando los plazos se señalan por días sin especificar otra cosa, ¿cómo se entienden computados?',
    options: [
      'Como días naturales incluyendo domingos y festivos',
      'Como días hábiles, excluyendo sábados, domingos y los declarados festivos',
      'Como días laborables de lunes a sábado inclusive',
      'Por horas corridas desde la publicación en el BOCM',
    ],
    correctIndex: 1,
    explanation:
      'El artículo 30.2 de la Ley 39/2015 establece que, salvo que por Ley o Derecho de la UE se disponga otro cómputo, los plazos expresados en días se entienden hábiles, excluyéndose del cómputo los sábados, los domingos y los declarados festivos.',
  },
  {
    id: 'org-14',
    scope: 'comunidad',
    block: 'organizacion',
    difficulty: 2,
    refTag: 'Bomberos CM y CECOP',
    prompt:
      'En la operativa de los Bomberos de la Comunidad de Madrid, ¿qué siglas designan al Centro de Coordinación Operativa desde el que se despachan medios y se sigue la intervención?',
    options: ['CECOP', 'CIMACC', 'SGPCI', 'CEIS-Sur'],
    correctIndex: 0,
    explanation:
      'El CECOP (Centro de Coordinación Operativa) gestiona la coordinación, despacho de dotaciones de los parques de la Comunidad de Madrid y enlace con 112 y otros intervinientes.',
  },
  {
    id: 'org-15',
    scope: 'ayuntamiento',
    block: 'organizacion',
    difficulty: 3,
    refTag: 'Ordenanza PCI Ayto. Madrid',
    prompt:
      'En el organigrama de los Parques de Bomberos del Ayuntamiento de Madrid, ¿qué función cumple el Oficial de Guardia respecto a los parques asignados a su sector o guardia?',
    options: [
      'Únicamente tareas administrativas de registro de nóminas',
      'La coordinación operativa, supervisión del servicio de guardia y mando en intervenciones relevantes',
      'La inspección tributaria de las licencias urbanísticas del distrito',
      'La gestión exclusiva del mantenimiento de vehículos en taller central',
    ],
    correctIndex: 1,
    explanation:
      'El Oficial de Guardia (junto con Suboficiales y Sargentos de Parque) ejerce el mando operativo y la coordinación de los distintos parques y trenes de salida durante su turno de guardia.',
  },
  {
    id: 'org-16',
    scope: 'ambos',
    block: 'organizacion',
    difficulty: 1,
    refTag: 'CE 1978 Título VIII',
    prompt:
      '¿Qué artículo de la Constitución Española garantiza la autonomía de los municipios y les otorga personalidad jurídica plena?',
    options: ['Artículo 137', 'Artículo 140', 'Artículo 149', 'Artículo 155'],
    correctIndex: 1,
    explanation:
      'El artículo 140 de la Constitución Española garantiza la autonomía de los municipios y establece que gozan de personalidad jurídica plena, correspondiendo su gobierno y administración a sus respectivos Ayuntamientos.',
  },

  // =========================================================================
  // BLOQUE 2: FÍSICA DEL FUEGO E HIDRÁULICA (16 preguntas)
  // =========================================================================
  {
    id: 'fue-01',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 1,
    refTag: 'Química y Física del Fuego',
    prompt:
      '¿Cuál es la diferencia fundamental entre el triángulo del fuego y el tetraedro del fuego?',
    options: [
      'El tetraedro añade la presión atmosférica al triángulo',
      'El tetraedro incorpora la reacción en cadena de radicales libres como cuarto elemento',
      'El tetraedro sustituye el comburente por un agente catalizador metálico',
      'El triángulo solo aplica a líquidos y el tetraedro a gases',
    ],
    correctIndex: 1,
    explanation:
      'El triángulo del fuego contempla combustible, comburente y energía de activación; el tetraedro añade la reacción en cadena (radicales libres), explicando la extinción por inhibición química.',
  },
  {
    id: 'fue-02',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Dinámica de Incendios',
    prompt:
      '¿Qué fenómeno se caracteriza por una combustión súbita generalizada en un recinto cuando la capa de gases calientes alcanza su temperatura de autoignición radiando calor sobre todos los combustibles expuestos?',
    options: ['Backdraft', 'Flashover', 'Boilover', 'Slopover'],
    correctIndex: 1,
    explanation:
      'El flashover (combustión súbita generalizada) ocurre en incendios controlados por el combustible con ventilación suficiente cuando la radiación del colchón de gases lleva todas las superficies combustibles a ignición casi simultánea.',
  },
  {
    id: 'fue-03',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Dinámica de Incendios',
    prompt:
      'Un recinto confinado presenta humo denso amarillento-grisáceo pulsando por rendijas, cristales ennegrecidos y ausencia de llama visible por déficit de oxígeno. Si se abre una puerta de golpe, ¿qué riesgo extremo existe?',
    options: [
      'Explosión de humo por ventilación súbita (Backdraft)',
      'Desbordamiento por ebullición de agua en hidrocarburos (Boilover)',
      'Cavitación térmica en los rociadores del techo',
      'Enfriamiento instantáneo sin reencendido',
    ],
    correctIndex: 0,
    explanation:
      'Un incendio limitado por la ventilación acumula gases pirolíticos calientes por encima del LSI. La entrada brusca de aire sitúa la mezcla dentro del rango de inflamabilidad y produce un backdraft.',
  },
  {
    id: 'fue-04',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 1,
    refTag: 'Norma UNE-EN 2 Clases de Fuego',
    prompt:
      'Según la norma europea UNE-EN 2, ¿a qué clase pertenecen los fuegos de metales combustibles como magnesio, sodio o potasio?',
    options: ['Clase B', 'Clase C', 'Clase D', 'Clase F'],
    correctIndex: 2,
    explanation:
      'La UNE-EN 2 clasifica: A (sólidos con brasa), B (líquidos o sólidos licuables), C (gases), D (metales) y F (aceites y grasas de cocina).',
  },
  {
    id: 'fue-05',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Hidráulica Básica',
    prompt:
      'En un tendido horizontal de manguera por el que circula un caudal constante de 400 l/min, si la sección interior se reduce a la mitad en un tramo, ¿qué ocurre con la velocidad del agua según la ecuación de continuidad (Q = S · v)?',
    options: [
      'Se reduce a la mitad',
      'Se duplica',
      'Permanece exactamente igual',
      'Se multiplica por cuatro',
    ],
    correctIndex: 1,
    explanation:
      'Al ser el agua prácticamente incompresible, el caudal Q = S · v permanece constante; si el área S se divide entre 2, la velocidad v debe multiplicarse por 2.',
  },
  {
    id: 'fue-06',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Pérdidas de Carga en Mangueras',
    prompt:
      'A igualdad de longitud y rugosidad, si duplicamos el caudal (Q) que circula por una manguera de 45 mm, ¿cómo varía aproximadamente la pérdida de carga por rozamiento?',
    options: [
      'Aumenta al doble (×2)',
      'Aumenta cuatro veces (×4)',
      'Disminuye a la mitad',
      'Aumenta ocho veces (×8)',
    ],
    correctIndex: 1,
    explanation:
      'La pérdida de carga en régimen turbulento es proporcional al cuadrado del caudal (J ∝ Q²). Al duplicar el caudal, la pérdida de carga se multiplica aproximadamente por 4.',
  },
  {
    id: 'fue-07',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Hidrostática y Presión',
    prompt:
      'En un edificio de Madrid necesitamos subir una línea hasta la planta 10 situada a 30 metros de altura respecto a la bomba. ¿Qué pérdida de presión estática supone exclusivamente ese desnivel geométrico?',
    options: ['1,5 bar', '3,0 bar', '4,5 bar', '0,3 bar'],
    correctIndex: 1,
    explanation:
      'Cada 10 metros de columna de agua equivalen aproximadamente a 1 bar (0,981 bar). Subir 30 metros consume 3 bar solo en vencer la altura geométrica, a lo que habrá que sumar pérdidas de carga y presión en lanza.',
  },
  {
    id: 'fue-08',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 3,
    refTag: 'Bombas Centrífugas',
    prompt:
      '¿Qué fenómeno hidráulico ocurre en el rodete de una bomba centrífuga cuando la presión en la aspiración cae por debajo de la presión de vapor del agua, formando burbujas que implosionan en la zona de alta presión?',
    options: ['Golpe de ariete', 'Cavitación', 'Efecto Venturi inverso', 'Subpresión capilar'],
    correctIndex: 1,
    explanation:
      'La cavitación se produce por un NPSH disponible insuficiente en la aspiración: el agua vaporiza y las burbujas colapsan violentamente sobre los álabes, provocando ruido característico, caída de caudal y erosión del rodete.',
  },
  {
    id: 'fue-09',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Golpe de Ariete',
    prompt:
      '¿Cómo se previene en la práctica operativa el golpe de ariete en un tendido largo de mangueras de 70 mm alimentado por autobomba?',
    options: [
      'Cerrando la lanza bruscamente en menos de medio segundo',
      'Abriendo y cerrando las válvulas y lanzas de forma progresiva y lenta',
      'Aumentando las revoluciones de la bomba justo antes de cerrar la lanza',
      'Reduciendo el diámetro de salida sin regulador de presión',
    ],
    correctIndex: 1,
    explanation:
      'El golpe de ariete es una sobrepresión transitoria debida a la variación brusca de la velocidad del fluido (ΔP = ρ·c·Δv). Cerrar y abrir lanzas y válvulas suavemente evita picos de presión que reventarían mangueras o dañarían la bomba.',
  },
  {
    id: 'fue-10',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Límites de Inflamabilidad',
    prompt:
      'Si la concentración de vapor de un gas combustible en el aire es superior a su Límite Superior de Inflamabilidad (LSI), la mezcla se encuentra:',
    options: [
      'Demasiado pobre para arder por falta de combustible',
      'Demasiado rica para arder por déficit de comburente (oxígeno)',
      'En su punto estequiométrico óptimo de detonación',
      'Por debajo del punto de destello (flash point)',
    ],
    correctIndex: 1,
    explanation:
      'Por encima del LSI hay exceso de gas combustible y falta oxígeno para propagar la llama. El peligro crítico al ventilar es que la dilución con aire haga descender la mezcla dentro del rango LII–LSI.',
  },
  {
    id: 'fue-11',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 1,
    refTag: 'Transferencia de Calor',
    prompt:
      'En un incendio en edificio de varias plantas, ¿cuál es el mecanismo principal por el que el humo y los gases calientes ascienden por el hueco de una escalera?',
    options: ['Conducción', 'Convección', 'Radiación infrarroja directa', 'Sublimación'],
    correctIndex: 1,
    explanation:
      'La convección desplaza fluidos (aire, humo y gases de combustión) por diferencia de densidad al calentarse, siendo la causa principal de propagación vertical en huecos de escalera y patinillos.',
  },
  {
    id: 'fue-12',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 3,
    refTag: 'Hidráulica de Tendidos',
    prompt:
      'Si sustituimos un tendido simple de 100 m de manguera de 45 mm por dos líneas paralelas de 45 mm alimentando al mismo caudal total Q, ¿cómo cambia la pérdida de carga del tendido respecto a la línea única?',
    options: [
      'Se reduce aproximadamente a la cuarta parte (1/4)',
      'Se duplica (×2)',
      'Se reduce exactamente a la mitad (1/2)',
      'Permanece invariable al ser el mismo diámetro',
    ],
    correctIndex: 0,
    explanation:
      'Al dividir el caudal total Q en dos mangueras paralelas, por cada una circula Q/2. Como la pérdida de carga es proporcional a Q², la pérdida de carga por línea cae a (1/2)² = 1/4 respecto al tendido único.',
  },
  {
    id: 'fue-13',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Espumas Extintoras',
    prompt:
      'Según su coeficiente de expansión, una espuma contra incendios con relación de expansión entre 20 y 200 se clasifica como:',
    options: ['Baja expansión', 'Media expansión', 'Alta expansión', 'Espuma seca estática'],
    correctIndex: 1,
    explanation:
      'La UNE-EN 1568 clasifica las espumas en: baja expansión (< 20, ideal para líquidos inflamables a distancia), media expansión (entre 20 y 200, inundación y sellado) y alta expansión (> 200, sótanos y grandes volúmenes).',
  },
  {
    id: 'fue-14',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Agentes Extintores: Agua',
    prompt:
      '¿Por qué el agua pulverizada es mucho más eficaz para absorber calor en fase gaseosa que un chorro compacto?',
    options: [
      'Porque el agua pulverizada tiene mayor calor latente de vaporización por kg',
      'Porque aumenta drásticamente la superficie específica de contacto, acelerando la vaporización',
      'Porque elimina químicamente los radicales libres por inhibición halógena',
      'Porque reduce la densidad del vapor de agua por debajo del aire frío',
    ],
    correctIndex: 1,
    explanation:
      'El calor latente de vaporización del agua (~2.257 kJ/kg) es idéntico, pero al atomizarla en gotas pequeñas se multiplica la superficie expuesta al calor, vaporizándose rápido y enfriando el colchón de gases.',
  },
  {
    id: 'fue-15',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 3,
    refTag: 'Boilover en Tanques',
    prompt:
      '¿Qué condiciones deben concurrir para que se produzca un Boilover en un tanque de combustible líquido?',
    options: [
      'Gas licuado a presión en recipiente metálico sometido a llama externa sin agua',
      'Agua en el fondo del tanque, petróleo crudo o combustible de amplio rango de destilación y propagación de onda térmica hasta el agua',
      'Alcohol puro miscible con agua en un bidón plástico cerrado',
      'Combustión de polvo metálico en suspensión dentro de un silo',
    ],
    correctIndex: 1,
    explanation:
      'El Boilover exige un líquido viscoso con componentes ligeros y pesados (como crudo) que forme una onda caliente descendente hasta alcanzar agua depositada en el fondo, vaporizándola súbitamente y proyectando el combustible ardiente.',
  },
  {
    id: 'fue-16',
    scope: 'ambos',
    block: 'fuego_hidraulica',
    difficulty: 2,
    refTag: 'Aspiración en Aguas Abiertas',
    prompt:
      'En condiciones atmosféricas normales a nivel del mar (1 atm), ¿cuál es la altura máxima teórica de aspiración de agua fría y por qué en la práctica ronda los 7–7,5 metros?',
    options: [
      '10,33 m teóricos; limitada en la práctica por pérdidas de carga, presión de vapor y estanqueidad',
      '20 m teóricos; limitada por el peso del mangote de 110 mm',
      '5 m teóricos; limitada por la fuerza centrífuga del rodete',
      '15 m teóricos; limitada por la viscosidad del agua dulce',
    ],
    correctIndex: 0,
    explanation:
      'La presión atmosférica sostiene una columna teórica máxima de 10,33 m de agua. Descontando pérdidas en alcachofa y mangote, presión de vapor del agua y el margen anticavitación, la aspiración práctica efectiva queda en unos 7–7,5 m (y algo menor en Madrid a ~650 m de altitud).',
  },

  // =========================================================================
  // BLOQUE 3: RESCATE, ESTRUCTURAS Y MERCANCÍAS PELIGROSAS (16 preguntas)
  // =========================================================================
  {
    id: 'res-01',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 1,
    refTag: 'ADR Panel Naranja',
    prompt:
      'En un panel naranja ADR de transporte de mercancías peligrosas, ¿qué indica la letra "X" delante del número de identificación de peligro (número Kemler)?',
    options: [
      'Que la materia es explosiva en masa únicamente',
      'Que la materia reacciona peligrosamente con el agua',
      'Que la cisterna está vacía sin limpiar',
      'Que requiere escolta obligatoria de bomberos',
    ],
    correctIndex: 1,
    explanation:
      'Según el ADR, la letra X antepuesta al número de identificación de peligro (por ejemplo X33 o X88) indica que la materia reacciona peligrosamente con el agua, prohibiéndose su uso salvo autorización experta.',
  },
  {
    id: 'res-02',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'ADR Código Kemler',
    prompt:
      'En un accidente de carretera en la M-40 o M-30, observamos una cisterna con el panel naranja 33 / 1203. ¿Qué significado tiene este código?',
    options: [
      'Gas tóxico inflamable (amoníaco anhidro)',
      'Líquido muy inflamable (gasolina / carburante ONU 1203)',
      'Materia corrosiva sólida comburente',
      'Líquido criogénico inerte (nitrógeno líquido)',
    ],
    correctIndex: 1,
    explanation:
      'La cifra superior 33 indica líquido muy inflamable (punto de inflamación < 23 °C) y el número inferior 1203 es el número ONU correspondiente a la gasolina.',
  },
  {
    id: 'res-03',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'BLEVE',
    prompt:
      '¿Qué significa el acrónimo BLEVE y qué riesgo crítico supone en cisternas de GLP (como propano o butano)?',
    options: [
      'Explosión de vapores que se expanden al hervir el líquido por fallo del recipiente calentado, con bola de fuego y proyección de metralla',
      'Combustión lenta de baja energía en vasos estancos sin aumento de presión',
      'Filtración laminar controlada a través de la válvula de alivio sin ignición',
      'Ebullición endotérmica estable por refrigeración con chorro pleno',
    ],
    correctIndex: 0,
    explanation:
      'BLEVE (Boiling Liquid Expanding Vapor Explosion) ocurre cuando un recipiente que contiene un líquido sobrecalentado bajo presión colapsa (habitualmente por incidencia directa de llama en la fase vapor no refrigerada), generando onda expansiva, metralla y bola de fuego.',
  },
  {
    id: 'res-04',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Zonificación NBQ / MPP',
    prompt:
      'En una intervención con fuga de mercancías peligrosas, ¿en cuántas zonas de trabajo se sectoriza operativamente el escenario desde el foco hacia el exterior?',
    options: [
      'Zona Caliente (intervención), Zona Templada (descontaminación/apoyo) y Zona Fría (mando y espera)',
      'Zona Roja y Zona Verde exclusivamente',
      'Zona Primitiva, Zona Secundaria y Perímetro Urbano',
      'Zona Interna y Anillo Exterior sin área de descontaminación',
    ],
    correctIndex: 0,
    explanation:
      'La zonificación estándar establece Zona Caliente (acceso restringido con EPI/ERA completo), Zona Templada (corredor de descontaminación, apoyo y relevos) y Zona Fría (PMA, logística y zona segura).',
  },
  {
    id: 'res-05',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 1,
    refTag: 'ERA Autonomía',
    prompt:
      'Un bombero porta un Equipo de Respiración Autónoma (ERA) con botella de 6,8 litros cargada a 300 bar. ¿Cuál es el volumen aproximado de aire libre disponible antes de descontar la reserva?',
    options: ['1.200 litros', '2.040 litros', '3.000 litros', '680 litros'],
    correctIndex: 1,
    explanation:
      'Por la ley de Boyle-Mariotte simplificada, V_aire ≈ V_botella × Presión = 6,8 × 300 = 2.040 litros de aire libre. La alarma de reserva suele saltar entre 50 y 60 bar.',
  },
  {
    id: 'res-06',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Excarcelación Tráfico',
    prompt:
      'Durante la excarcelación en un accidente de tráfico con un vehículo híbrido o eléctrico moderno, ¿cuál es una precaución prioritaria antes de cortar pilares o estribos?',
    options: [
      'Estabilizar el vehículo, inmovilizarlo, localizar e identificar cableado naranja de alta tensión y puntos de corte seguro, y desconectar la batería de 12 V / conector de servicio según ficha de rescate',
      'Cortar directamente la batería de tracción de alta tensión con la cizalla hidráulica',
      'Inundar el habitáculo con espuma de alta expansión de forma preventiva',
      'Retirar el volante con palanca antes de calzar las ruedas',
    ],
    correctIndex: 0,
    explanation:
      'Las hojas de rescate identifican cables naranjas de alta tensión, generadores de gas de airbags y refuerzos de acero al boro. Nunca se corta un cable naranja ni la batería de tracción; primero se estabiliza, se apaga/desconecta 12 V y se consultan zonas seguras.',
  },
  {
    id: 'res-07',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Estructuras y Apeos',
    prompt:
      'En una grieta de origen estructural en un muro de carga de ladrillo, ¿qué tipo de fisura suele delatar un asentamiento diferencial en uno de los extremos de la cimentación?',
    options: [
      'Fisura horizontal perfecta en la mitad del forjado sin inclinación',
      'Grieta escalonada o inclinada a unos 45° hacia el lado que ha cedido',
      'Microfisura superficial exclusivamente en la pintura plástica',
      'Descuelgue simétrico del falso techo de escayola',
    ],
    correctIndex: 1,
    explanation:
      'Los asientos diferenciales provocan esfuerzos cortantes en fábrica de ladrillo que se manifiestan como grietas inclinadas (~45°) o escalonadas siguiendo las juntas hacia la zona que desciende.',
  },
  {
    id: 'res-08',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Rescate en Espacios Confinados',
    prompt:
      'Antes de que un bombero descienda a un pozo o colector considerado espacio confinado, ¿cuál es el orden correcto de actuación respecto a la atmósfera interior?',
    options: [
      'Entrar con rapidez sin medidor y ventilar al salir',
      'Medir gases a distintas alturas desde el exterior (O₂, explosividad LEL, CO, H₂S), ventilar de forma forzada y mantener vigilancia y rescate exterior preparado',
      'Encender una bengala de comprobación para verificar presencia de oxígeno',
      'Bajar primero sin arnés para ganar movilidad y bajar el trípode después',
    ],
    correctIndex: 1,
    explanation:
      'Siempre se mide la atmósfera estratificada (gases más ligeros arriba, más pesados abajo) desde el exterior, se ventila adecuadamente y se accede con ERA/arnés, línea de vida y equipo de rescate en superficie.',
  },
  {
    id: 'res-09',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 3,
    refTag: 'Rescate Vertical / Polipastos',
    prompt:
      'Si montamos un polipasto simple con ventaja mecánica teórica 3:1 (Z-rig) para elevar una camilla de 90 kg, ¿qué fuerza teórica ideal debemos aplicar en el cabo tractor (despreciando rozamientos)?',
    options: ['90 kgf', '45 kgf', '30 kgf', '15 kgf'],
    correctIndex: 2,
    explanation:
      'En un sistema 3:1 la carga se divide teóricamente entre 3 tramos de cuerda (90 / 3 = 30 kgf), aunque en la práctica el rozamiento de poleas y mosquetones aumenta el esfuerzo real.',
  },
  {
    id: 'res-10',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'ADR Clases de Peligro',
    prompt:
      'Según la clasificación del ADR, ¿a qué clase pertenecen los gases (inflamables, no inflamables-no tóxicos y tóxicos)?',
    options: ['Clase 1', 'Clase 2', 'Clase 4.1', 'Clase 6.2'],
    correctIndex: 1,
    explanation:
      'En el ADR: Clase 1 (Explosivos), Clase 2 (Gases), Clase 3 (Líquidos inflamables), Clase 4 (Sólidos inflamables / espontáneos / con agua), Clase 5 (Comburentes y peróxidos), Clase 6 (Tóxicos e infecciosos), Clase 7 (Radiactivos), Clase 8 (Corrosivos) y Clase 9 (Peligros diversos).',
  },
  {
    id: 'res-11',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Apeos y Apuntalamientos',
    prompt:
      'En un apuntalamiento vertical de un forjado dañado con puntales telescópicos o rollizos de madera, ¿qué elementos son imprescindibles arriba y abajo para repartir la carga y evitar punzonamientos?',
    options: [
      'Durmiente o sopanda arriba y durmiente o solera abajo, junto con cuñas de ajuste',
      'Únicamente el puntal apoyado directamente sobre la bovedilla cerámica',
      'Cinchas textiles sin base de madera',
      'Espuma de poliuretano expansiva entre el puntal y el techo',
    ],
    correctIndex: 0,
    explanation:
      'Los puntales nunca deben apoyar puntualmente sobre elementos débiles; necesitan sopandas/cabeceros en cabeza y durmientes/soleras en base para distribuir esfuerzos sobre viguetas o zonas portantes, ajustados con cuñas.',
  },
  {
    id: 'res-12',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 1,
    refTag: 'Triaje START en IMV',
    prompt:
      'En un Incidente de Múltiples Víctimas (IMV), aplicando el método de triaje básico START, ¿qué color de tarjeta se asigna a un herido que no respira tras abrir la vía aérea?',
    options: [
      'Rojo (prioridad inmediata)',
      'Amarillo (demorable)',
      'Verde (leve)',
      'Negro / Gris (fallecido o irrecuperable)',
    ],
    correctIndex: 3,
    explanation:
      'En el algoritmo START, si tras realizar la maniobra de apertura de vía aérea la víctima no inicia respiración espontánea, se etiqueta como Negro/fallecido para concentrar recursos en quienes tienen probabilidad de supervivencia.',
  },
  {
    id: 'res-13',
    scope: 'comunidad',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Rescate en Montaña / GERA CM',
    prompt:
      'En la Comunidad de Madrid (Sierra de Guadarrama), ¿qué grupo especializado del Cuerpo de Bomberos de la Comunidad de Madrid interviene en rescates de montaña y medio natural?',
    options: ['GERA', 'GEO', 'UMAD', 'GRUCAM'],
    correctIndex: 0,
    explanation:
      'El GERA (Grupo Especial de Rescate en Altura) del Cuerpo de Bomberos de la Comunidad de Madrid tiene base en el Parque de Navacerrada y opera con helicóptero en rescates de montaña y alta complejidad.',
  },
  {
    id: 'res-14',
    scope: 'ayuntamiento',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Túneles M-30 Madrid',
    prompt:
      'En una intervención por incendio dentro de un túnel carretero urbano como Madrid Calle 30 (M-30), ¿por qué lado debe realizarse preferentemente el ataque respecto a la ventilación longitudinal?',
    options: [
      'A favor de la corriente de ventilación (desde aguas arriba, con el aire fresco a la espalda)',
      'Siempre en contra de la corriente de ventilación para recibir el humo de frente',
      'Desde la salida de humos sin equipo de respiración',
      'Desconectando toda la ventilación mecánica antes de localizar el foco',
    ],
    correctIndex: 0,
    explanation:
      'La táctica estándar en túneles con ventilación longitudinal es atacar aguas arriba (a favor de la corriente de aire fresco), protegiendo la vía de acceso, mejorando la visibilidad y empujando el humo hacia la salida evacuada.',
  },
  {
    id: 'res-15',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 3,
    refTag: 'Cámaras Térmicas (TIC)',
    prompt:
      'Al utilizar una cámara termográfica en un incendio interior, ¿por qué puede mostrarnos un falso reflejo o no ver a través de un cristal transparente normal?',
    options: [
      'Porque el vidrio es opaco a la radiación infrarroja de onda larga (8–14 μm) y actúa como espejo térmico',
      'Porque el cristal amplifica la señal térmica hasta saturar el sensor',
      'Porque las cámaras térmicas solo funcionan por debajo de 40 °C',
      'Porque el agua líquida vuelve transparente al vidrio frente al infrarrojo',
    ],
    correctIndex: 0,
    explanation:
      'El vidrio común bloquea el infrarrojo lejano en la banda de 8–14 μm, reflejando el calor del propio bombero o del entorno como un espejo; nunca debe confiarse en que "no hay nadie" detrás de una mampara acristalada sin verificar.',
  },
  {
    id: 'res-16',
    scope: 'ambos',
    block: 'rescate_mpp',
    difficulty: 2,
    refTag: 'Riesgo Eléctrico en Intervención',
    prompt:
      'Ante un cable eléctrico de alta tensión caído sobre la calzada o sobre un vehículo en accidente, ¿qué fenómeno puede electrocutar a un rescatador que camine dando zancadas largas cerca del punto de contacto?',
    options: [
      'La tensión de paso',
      'La inducción magnética en seco de baja frecuencia por debajo de 12 V',
      'La descarga estática del calzado dieléctrico',
      'El efecto Peltier del asfalto',
    ],
    correctIndex: 0,
    explanation:
      'La corriente que drena a tierra genera anillos equipotenciales; la diferencia de potencial entre los dos pies al dar un paso (tensión de paso) puede provocar una descarga mortal. Se debe mantener distancia de seguridad o salir con pasos muy cortos/pies juntos.',
  },

  // =========================================================================
  // BLOQUE 4: PREVENCIÓN, PCI Y NORMATIVA (16 preguntas)
  // =========================================================================
  {
    id: 'pre-01',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'CTE DB-SI 4 BIEs',
    prompt:
      'Según el RIPCI (RD 513/2017) y el CTE DB-SI, ¿qué radio de acción máximo se exige al proyectar una Boca de Incendio Equipada (BIE) de 25 mm o 45 mm en un edificio?',
    options: ['15 metros', '25 metros', '35 metros', '50 metros'],
    correctIndex: 1,
    explanation:
      'El emplazamiento de las BIE debe cubrir toda la superficie del sector considerando un radio de acción de 25 m (20 m de longitud habitual de manguera más 5 m de alcance del chorro, con mangueras de máximo 20 m en 45 mm o hasta 30 m si fuera 25 mm semirrígida conforme a su radio de cobertura).',
  },
  {
    id: 'pre-02',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'CTE DB-SI 4 Columna Seca',
    prompt:
      'En edificios de uso residencial vivienda, comercial o administrativo (según CTE DB-SI 4), ¿a partir de qué altura de evacuación es obligatoria la instalación de columna seca para uso exclusivo de los bomberos?',
    options: [
      'Más de 15 metros',
      'Más de 24 metros',
      'Más de 36 metros',
      'Más de 50 metros',
    ],
    correctIndex: 1,
    explanation:
      'El CTE DB-SI 4 exige columna seca en general cuando la altura de evacuación excede de 24 m (y en uso Hospitalario a partir de 15 m, o en garajes con más de tres plantas bajo rasante).',
  },
  {
    id: 'pre-03',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'Resistencia al Fuego REI / EI / R',
    prompt:
      'En la clasificación europea de resistencia al fuego de elementos constructivos (CTE DB-SI), ¿qué tres parámetros representa el acrónimo "REI 120"?',
    options: [
      'Capacidad portante (R), Integridad al paso de llamas/gases (E) y Aislamiento térmico (I) durante 120 minutos',
      'Reacción al fuego (R), Emisión de humos (E) e Ignifugación química (I)',
      'Resistencia sísmica (R), Estanqueidad hidráulica (E) e Incombustibilidad (I)',
      'Retardo de ignición (R), Evacuación (E) y Iluminación de emergencia (I)',
    ],
    correctIndex: 0,
    explanation:
      'R = capacidad portante, E = integridad frente al paso de llamas y gases calientes, I = aislamiento térmico en la cara no expuesta. El número expresa los minutos de ensayo normalizado.',
  },
  {
    id: 'pre-04',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 1,
    refTag: 'RIPCI RD 513/2017 Extintores',
    prompt:
      'Según el RIPCI (RD 513/2017), ¿cada cuánto tiempo debe realizarse la prueba hidráulica de retimbrado de un extintor portátil de incendios (hasta una vida útil máxima de 20 años)?',
    options: ['Cada año', 'Cada 3 años', 'Cada 5 años', 'Cada 10 años'],
    correctIndex: 2,
    explanation:
      'El RIPCI establece que cada 5 años el extintor debe someterse a prueba de presión hidráulica (retimbrado) por empresa mantenedora autorizada, con una vida útil máxima de 20 años desde la fecha de fabricación.',
  },
  {
    id: 'pre-05',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'CTE DB-SI 5 Intervención Bomberos',
    prompt:
      'Según el CTE DB-SI 5 (Intervención de los bomberos), en viales de aproximación para vehículos de bomberos, ¿qué anchura mínima libre y altura mínima libre (gálibo) deben garantizarse en tramos rectos?',
    options: [
      'Anchura mínima 3,5 m y gálibo mínimo 4,5 m',
      'Anchura mínima 2,5 m y gálibo mínimo 3,0 m',
      'Anchura mínima 5,0 m y gálibo mínimo 6,0 m',
      'Anchura mínima 3,0 m y gálibo mínimo 3,5 m',
    ],
    correctIndex: 0,
    explanation:
      'El CTE DB-SI 5 exige en los viales de aproximación una anchura mínima libre de 3,5 m, altura mínima libre o gálibo de 4,5 m y capacidad portante de al menos 20 kN/m².',
  },
  {
    id: 'pre-06',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'CTE DB-SI 5 Fachadas',
    prompt:
      '¿Qué anchura mínima libre debe tener un hueco de fachada accesible para bomberos en cada planta (con altura de evacuación superior a 9 m) según el CTE DB-SI 5?',
    options: [
      '0,60 m de ancho × 0,90 m de alto',
      '0,80 m de ancho × 1,20 m de alto',
      '1,20 m de ancho × 2,00 m de alto',
      '0,50 m de ancho × 0,50 m de alto',
    ],
    correctIndex: 1,
    explanation:
      'El apartado 2 de DB-SI 5 establece que las aberturas en fachada para acceso de bomberos deben tener dimensiones mínimas de 0,80 m en horizontal y 1,20 m en vertical, con alféizar no superior a 1,20 m.',
  },
  {
    id: 'pre-07',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 3,
    refTag: 'CTE DB-SI 3 Evacuación',
    prompt:
      'En una planta o recinto con una única salida de planta disponible, ¿cuál es el recorrido máximo de evacuación permitido como regla general en el CTE DB-SI 3 (salvo excepciones específicas)?',
    options: ['15 metros', '25 metros', '35 metros', '50 metros'],
    correctIndex: 1,
    explanation:
      'Como regla general en el CTE DB-SI 3 (Tabla 3.1), la longitud de los recorridos de evacuación hasta una salida de planta cuando solo existe una salida no excederá de 25 m (35 m en uso Aparcamiento o plantas de salida directa al exterior con baja ocupación, y 50 m cuando hay más de una salida).',
  },
  {
    id: 'pre-08',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 1,
    refTag: 'UNE-EN 469 EPI Bombero',
    prompt:
      '¿Qué norma europea regula los requisitos mínimos de prestación de la ropa de protección estructural para bomberos en lucha contra incendios?',
    options: ['UNE-EN 469', 'UNE-EN 166', 'UNE-EN 388', 'UNE-EN 149'],
    correctIndex: 0,
    explanation:
      'La norma UNE-EN 469 establece los requisitos de diseño y prestaciones térmicas, mecánicas e impermeabilidad (niveles Xf, Xr, Y, Z) de los trajes de intervención estructural de bomberos.',
  },
  {
    id: 'pre-09',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'Ley 31/1995 PRL',
    prompt:
      'Según la Ley 31/1995 de Prevención de Riesgos Laborales, ¿cómo deben anteponerse las medidas de protección cuando no es posible eliminar un riesgo en su origen?',
    options: [
      'La protección individual frente a la colectiva',
      'La protección colectiva frente a la protección individual',
      'La compensación económica frente a la prevención técnica',
      'La rotación horaria exclusivamente',
    ],
    correctIndex: 1,
    explanation:
      'El artículo 15.1.h) de la LPRL fija como principio de la acción preventiva adoptar medidas que antepongan la protección colectiva a la individual.',
  },
  {
    id: 'pre-10',
    scope: 'ayuntamiento',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'OPI Ayuntamiento de Madrid',
    prompt:
      'En el municipio de Madrid, ¿qué norma municipal regula específicamente las condiciones de protección contra incendios complementarias, inspecciones y medidas preventivas en edificios y actividades?',
    options: [
      'La Ordenanza de Prevención de Incendios (OPI) del Ayuntamiento de Madrid',
      'El Código Técnico Agrario de la Villa',
      'La Ley de Seguridad Vial Urbana',
      'El Estatuto de Movilidad Metropolitana',
    ],
    correctIndex: 0,
    explanation:
      'La Ordenanza de Prevención de Incendios del Ayuntamiento de Madrid complementa la normativa estatal (CTE DB-SI y RIPCI/RSCIEI) en el término municipal madrileño en materias de inspección, hidrantes y seguridad.',
  },
  {
    id: 'pre-11',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'CTE DB-SI 2 Propagación Exterior',
    prompt:
      'Para limitar la propagación exterior vertical por fachada entre dos sectores de incendio o viviendas superpuestas según CTE DB-SI 2, ¿qué altura mínima suele exigirse a la franja resistente al fuego EI 60 entre huecos?',
    options: ['0,50 metros', '1,00 metro', '2,50 metros', '0,30 metros'],
    correctIndex: 1,
    explanation:
      'El CTE DB-SI 2 exige una franja EI 60 de al menos 1,00 m de altura medida sobre el plano de fachada (pudiendo reducirse mediante salientes horizontales/voladizos según tabla).',
  },
  {
    id: 'pre-12',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'RD 393/2007 Norma Básica Autoprotección',
    prompt:
      'Según el Real Decreto 393/2007 (Norma Básica de Autoprotección), ¿con qué periodicidad máxima mínima debe revisarse el Plan de Autoprotección y realizarse simulacros?',
    options: [
      'Revisión al menos cada 3 años y simulacro al menos una vez al año',
      'Revisión cada 10 años y simulacro cada 5 años',
      'Únicamente cuando haya un incendio real',
      'Revisión mensual obligatoria por el parque de bomberos',
    ],
    correctIndex: 0,
    explanation:
      'El RD 393/2007 obliga a realizar simulacros con la periodicidad mínima que fije el propio plan y en todo caso al menos una vez al año, y a revisar el Plan siempre que haya modificaciones sustanciales y al menos cada 3 años.',
  },
  {
    id: 'pre-13',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 3,
    refTag: 'RIPCI RD 513/2017 Hidrantes',
    prompt:
      'En las bocas de toma de columna seca (arqueta de fachada para bomberos), ¿qué tipo de racor normalizado en España se emplea en las conexiones de 70 mm y 45 mm?',
    options: [
      'Racor Storz alemán obligatorio en toda España',
      'Racor tipo Barcelona (UNE 23400)',
      'Racor Guillemin francés',
      'Rosca Whitworth de 3 pulgadas',
    ],
    correctIndex: 1,
    explanation:
      'En España la conexión normalizada para mangueras, BIEs, hidrantes y columnas secas según el RIPCI es el racor tipo Barcelona (norma UNE 23400) en diámetros de 25, 45 y 70 mm.',
  },
  {
    id: 'pre-14',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'CTE DB-SI 4 Extintores',
    prompt:
      'Como criterio general del CTE DB-SI 4, ¿a qué distancia máxima en recorrido real desde cualquier origen de evacuación debe existir un extintor portátil?',
    options: ['10 metros', '15 metros', '25 metros', '30 metros'],
    correctIndex: 1,
    explanation:
      'El CTE DB-SI 4 establece como criterio general la colocación de extintores de eficacia mínima 21A-113B a un recorrido máximo de 15 m desde todo origen de evacuación.',
  },
  {
    id: 'pre-15',
    scope: 'comunidad',
    block: 'prevencion_normativa',
    difficulty: 2,
    refTag: 'RSCIEI Industria',
    prompt:
      'En establecimientos industriales de la Comunidad de Madrid regulados por el RSCIEI, ¿qué parámetro clasifica la peligrosidad potencial del sector en Riesgo Intrínseco Bajo, Medio o Alto?',
    options: [
      'La densidad de carga de fuego ponderada y corregida (Qs en MJ/m² o Mcal/m²)',
      'El número de trabajadores administrativos exclusivamente',
      'La distancia en kilómetros al parque de bomberos más cercano',
      'La potencia eléctrica contratada en kW únicamente',
    ],
    correctIndex: 0,
    explanation:
      'El Reglamento de Seguridad Contra Incendios en los Establecimientos Industriales (RSCIEI) determina el Nivel de Riesgo Intrínseco (Bajo 1–2, Medio 3–5, Alto 6–8) a partir de la densidad de carga de fuego ponderada y corregida Qs.',
  },
  {
    id: 'pre-16',
    scope: 'ambos',
    block: 'prevencion_normativa',
    difficulty: 1,
    refTag: 'Reacción al Fuego Euroclases',
    prompt:
      'En la clasificación europea de reacción al fuego de materiales de construcción (UNE-EN 13501-1), ¿qué significa la euroclase A1?',
    options: [
      'Material altamente inflamable con caída de gotas ardientes',
      'Material no combustible que no contribuye en absoluto al fuego',
      'Material combustible de propagación rápida en techos',
      'Material certificado únicamente para mobiliario exterior',
    ],
    correctIndex: 1,
    explanation:
      'Las euroclases van de A1 y A2 (no combustibles) hasta B, C, D, E y F (orden creciente de contribución al fuego), acompañadas de subíndices de opacidad de humos (s1–s3) y goteo de partículas inflamadas (d0–d2).',
  },
];

export const QUESTIONS_BY_ID: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q]),
);
