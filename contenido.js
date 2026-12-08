'use strict';

const studyTopics = [
  {
    id: 'funcion-publica', name: 'Función pública', short: 'Ética, control y responsabilidad',
    intro: 'La función pública es la actividad que una persona realiza en nombre o al servicio de una entidad de la Administración. Su finalidad es servir a la Nación y mejorar la atención a la ciudadanía mediante el buen uso de los recursos.',
    points: [
      ['Alcance', 'La actividad puede ser temporal o permanente, remunerada u honoraria, y darse en cualquier nivel jerárquico. Una persona que colabora ad honorem puede ejercer función pública si actúa al servicio de la entidad.'],
      ['Acceso y vínculo con la entidad', 'El concurso es la vía ordinaria estudiada. Los cargos de confianza se rigen por las reglas de designación aplicables. Distingue la forma de acceso de la duración y del régimen del vínculo, como el CAS.'],
      ['Control gubernamental', 'La Ley 27785 lo define mediante la supervisión, vigilancia y verificación de los actos y resultados de la gestión pública. Evalúa eficiencia, eficacia, transparencia, economía y cumplimiento de las normas. Es integral y permanente.'],
      ['Dos formas de clasificar el control', 'Previo, simultáneo y posterior indican cuándo tiene lugar. Interno y externo identifican quién lo ejerce y bajo qué marco. El control interno de la entidad comprende cautela previa y simultánea y verificación posterior.'],
      ['Responsabilidad', 'En sentido general, significa responder por los propios actos. En sentido jurídico puede exigir la reparación del daño. Un hallazgo de control permite identificar hechos y posibles infracciones. La atribución requiere examinar la conducta, su imputación y la vía aplicable.'],
      ['Deber ético de responsabilidad', 'La Ley 27815 exige el cumplimiento cabal de las funciones y el respeto a los derechos de los administrados. Ante situaciones extraordinarias, comprende las tareas necesarias para mitigar o superar la dificultad, dentro del marco aplicable.'],
    ],
    note: ['Distinción para el examen', 'La función pública describe la actividad de quien actúa por la entidad. El servicio público describe la prestación organizada que recibe la ciudadanía.'],
    ref: 'Función pública, pp. 2–12. Ley 27815, arts. 2, 3 y 7.6. Ley 27785, arts. 6–8.',
    flash: [
      ['¿Puede una persona que trabaja ad honorem ejercer función pública?', 'Sí. La Ley 27815 incluye la actividad honoraria realizada en nombre o al servicio de una entidad pública.'],
      ['¿Cuáles son los fines de la función pública?', 'Servir a la Nación y mejorar la atención a la ciudadanía mediante mayor eficiencia y buen uso de los recursos públicos.'],
      ['¿Qué diferencia hay entre control previo, simultáneo y posterior?', 'El previo se ejerce antes de la actuación, el simultáneo durante y el posterior después.'],
      ['¿Qué observa el control gubernamental?', 'Los actos y resultados de la gestión, la observancia de las normas y el uso eficiente, eficaz, transparente y económico de los recursos.'],
      ['¿Qué deber aplica ante una tarea extraordinaria necesaria para superar una emergencia?', 'El deber de responsabilidad, que comprende tareas extraordinarias necesarias para enfrentar la dificultad y el respeto a los derechos de los administrados.'],
    ],
  },
  {
    id: 'servicios-publicos', name: 'Servicios públicos', short: 'Prestación y acceso',
    intro: 'Un servicio público es una actividad organizada para atender una necesidad colectiva con prestaciones que puedan mantenerse en el tiempo y a las que se acceda en condiciones de igualdad.',
    points: [
      ['Autores de la sesión', 'Hauriou destaca la prestación técnica, regular y continua. Duguit sitúa el servicio público en el centro de la justificación del Estado. Bielsa admite que la Administración atienda necesidades colectivas mediante prestación directa o indirecta.'],
      ['Cuatro caracteres', 'Generalidad es el alcance para los destinatarios. Igualdad o uniformidad es el acceso en condiciones equivalentes para situaciones comparables. Regularidad exige reglas y estándares de calidad. Continuidad exige que la prestación se mantenga en el tiempo.'],
      ['Organización y sujetos', 'La prestación requiere organizar medios humanos y materiales. La clase distingue Administración, entidad gestora y usuario, dentro de una relación con componentes reglamentarios y, según el servicio, contractuales.'],
      ['Criterio del Tribunal Constitucional', 'El fundamento 40 de la STC 00034-2004-PI/TC destaca la esencialidad para la comunidad, la continuidad, la regularidad y el acceso igualitario. El fundamento 41 pone el acento en la garantía de la prestación, con gestión pública o privada.'],
      ['Constitución y ámbito local', 'El art. 58 enmarca la actuación estatal, el 65 protege a consumidores y usuarios y el 119 trata la dirección y gestión de los servicios públicos. El 195.5 atribuye competencias sobre servicios locales y el 197 se refiere, entre otros asuntos, a seguridad ciudadana.'],
      ['Ejemplos e historia', 'La sesión pasa de los antecedentes de agua, alumbrado y correos en el siglo XIX a la actividad prestacional del siglo XX y al marco de 1993. Entre los ejemplos locales están limpieza pública, saneamiento, transporte y seguridad ciudadana, según las competencias respectivas.'],
    ],
    note: ['Distinción para el examen', 'Si el agua llega todos los días, pero incumple los estándares de calidad, el problema principal es de regularidad. Si se interrumpe repetidamente, el problema principal es de continuidad.'],
    ref: 'Servicios públicos, diap. 3–12. Constitución, arts. 58, 65, 119, 195.5 y 197. Ley 27972, art. 73.',
    flash: [
      ['¿Qué debes comprobar para distinguir regularidad y continuidad?', 'Regularidad examina condiciones y calidad. Continuidad examina la permanencia o las interrupciones de la prestación.'],
      ['¿Qué diferencia la generalidad de la igualdad?', 'Generalidad alude al alcance del servicio para sus destinatarios. Igualdad exige trato equivalente para usuarios en condiciones comparables.'],
      ['¿Puede un privado prestar un servicio público?', 'Sí. Según el Tribunal Constitucional, el Estado conserva la obligación de garantizar la prestación.'],
      ['¿Qué reconoce el artículo 195.5 de la Constitución?', 'La competencia de los gobiernos locales para organizar, reglamentar y administrar los servicios públicos locales de su responsabilidad.'],
      ['¿Por qué la organización importa para definir el servicio público?', 'Porque la actividad se sostiene con medios humanos y materiales coordinados. Un acto aislado puede formar parte de la prestación.'],
    ],
  },
  {
    id: 'poder-de-policia', name: 'Poder de policía', short: 'Límites y medidas administrativas',
    intro: 'La policía administrativa comprende actuaciones que regulan o limitan actividades particulares para proteger intereses como la seguridad, la tranquilidad y la salubridad, dentro de la competencia y los límites legales.',
    points: [
      ['Distinción de Dromi', 'El poder de policía se manifiesta al regular derechos desde la función legislativa. La policía administrativa aplica esas reglas desde la función administrativa mediante actos y medidas concretas. La expresión policía también puede designar a un agente o a un órgano según el contexto.'],
      ['Finalidad y naturaleza', 'La actividad administrativa de policía tiene carácter principalmente preventivo. Se distingue de la prestación de servicios, que satisface necesidades colectivas, y del fomento, que incentiva conductas de interés público. Una inspección puede dar lugar a una sanción cuando concurren los requisitos aplicables.'],
      ['Medios', 'El reglamento desarrolla la ley. La autorización permite ejercer una actividad sujeta a un obstáculo jurídico previo. La orden impone un mandato concreto. La coacción material ejecuta forzosamente una medida cuando el ordenamiento lo permite.'],
      ['Constitución', 'El art. 2 reconoce derechos y prevé condiciones o límites específicos. Los arts. 44 y 45 recogen fines y límites del poder estatal, el art. 65 protege la salud y seguridad de consumidores y usuarios, y los arts. 70 y 72 ilustran límites y garantías vinculados a la propiedad.'],
      ['Cómo evaluar una restricción', 'Comprueba qué entidad es competente, qué norma le permite actuar, qué fin público persigue y cómo se justifica la medida por sus circunstancias. Si hay sanción, examina también la infracción, el procedimiento y las garantías del administrado.'],
      ['Crítica de Gordillo', 'Una noción autónoma de poder de policía no crea nuevas facultades de limitar derechos. El examen debe centrarse en las atribuciones concretas y las libertades y garantías que las limitan.'],
    ],
    note: ['Ejemplo para comparar', 'Recoger residuos es una prestación de servicio público. Inspeccionar el cumplimiento del horario municipal de disposición de residuos es policía administrativa. Aplicar una multa requiere el análisis propio de la potestad sancionadora.'],
    ref: 'Poder de policía, diap. 7–11 y 14–34. Constitución, arts. 2, 44, 45, 65, 70 y 72. Ley 27444.',
    flash: [
      ['Según Dromi, ¿cómo se distinguen el poder de policía y la policía administrativa?', 'El primero regula derechos desde la función legislativa. La segunda aplica esa regulación desde la función administrativa.'],
      ['¿Cuáles son los medios de policía estudiados?', 'Reglamento, autorización, orden administrativa y coacción material.'],
      ['¿Cómo se distinguen una autorización y una orden?', 'La autorización remueve una limitación jurídica para ejercer una actividad. La orden impone un mandato concreto al administrado.'],
      ['¿Qué compruebas al analizar una restricción a un derecho?', 'Competencia, habilitación jurídica, fin público y razonabilidad. Si hay sanción, verifica además las garantías del procedimiento.'],
      ['¿Cuál es la crítica de Gordillo?', 'La noción general de poder de policía no otorga por sí sola facultades restrictivas. Hay que identificar atribuciones concretas y proteger las libertades y garantías.'],
    ],
  },
  {
    id: 'contrato-administrativo', name: 'Contrato administrativo', short: 'Prerrogativas y controversias',
    intro: 'En el enfoque clásico del curso, el contrato administrativo cumple una finalidad pública y puede estar sujeto a prerrogativas de la Administración. Para resolver un caso, identifica el régimen que gobierna el contrato.',
    points: [
      ['Prerrogativas en la doctrina', 'La presentación menciona dirección, control, interpretación y modificación unilateral, así como potestades sancionadoras y resolutorias. Su ejercicio exige fundamento y respeto de condiciones, competencias y límites.'],
      ['Contratos privados de la Administración', 'En la distinción clásica, el Estado puede actuar en una posición comparable a la de un particular. Identifica el objeto, la finalidad, las reglas del acuerdo y las facultades atribuidas por el ordenamiento.'],
      ['Modificación contractual', 'La Ley 32069 regula la modificación contractual para que el contrato alcance su finalidad de manera oportuna y eficiente. Para un adicional o una reducción, revisa el tipo de contrato, la autoridad competente, los requisitos y el límite correspondiente.'],
      ['Equilibrio económico-financiero', 'Protege la equivalencia económica entre derechos y obligaciones. Bajo el art. 63.2 de la Ley 32069, cuando una modificación rompe el equilibrio, la parte beneficiada debe compensar a la perjudicada para restablecerlo.'],
      ['Excepción de contrato incumplido', 'Exceptio non adimpleti contractus identifica la excepción frente a la exigencia de cumplir cuando la contraparte incumple. Sus efectos en un contrato administrativo dependen del régimen aplicable y de los límites que imponga la finalidad pública.'],
      ['Controversias en ejecución', 'La Ley 32069 regula la junta de prevención y resolución de disputas, la conciliación y el arbitraje según el supuesto. En conciliación, las partes llegan a un acuerdo en materia conciliable. En arbitraje, el tribunal arbitral decide mediante laudo.'],
    ],
    note: ['Dato que conviene verificar', 'La presentación menciona porcentajes y plazos de un contexto anterior. Para el régimen de la Ley 32069, consulta los arts. 63–64 según el objeto contractual y los arts. 76–84 según el mecanismo y la materia controvertida.'],
    ref: 'Contrato administrativo, diap. 2–6. Ley 32069, arts. 63–64 y 76–84.',
    flash: [
      ['¿Qué prerrogativas enumera la doctrina clásica?', 'Dirección y control, interpretación, modificación unilateral, sanción y resolución, sujetas al marco jurídico.'],
      ['¿Por qué importa el tipo de prestación para aprobar un adicional?', 'Porque la autoridad, el procedimiento y los límites aplicables dependen del objeto y de su regulación.'],
      ['¿Qué protege el equilibrio económico-financiero?', 'La equivalencia económica del contrato. Si una modificación la altera, el art. 63.2 contempla compensar a la parte perjudicada para restablecerla.'],
      ['¿Qué significa exceptio non adimpleti contractus?', 'Excepción de contrato incumplido. Sus efectos se determinan conforme al régimen del contrato.'],
      ['¿Qué diferencia la conciliación del arbitraje?', 'En conciliación, las partes acuerdan la solución. En arbitraje, un tribunal arbitral decide por laudo.'],
    ],
  },
  {
    id: 'oece', name: 'OECE y contrataciones', short: 'Actores, procesos y registros',
    intro: 'La contratación pública permite adquirir bienes, servicios y obras para satisfacer necesidades públicas. En el régimen de la Ley 32069, el OECE cumple funciones especializadas de orientación, supervisión y administración de registros.',
    points: [
      ['Quién es el OECE', 'Es el Organismo Especializado para las Contrataciones Públicas Eficientes. El nuevo régimen entró en vigencia el 22 de abril de 2025. El material combina siglas y conceptos de distintas etapas.'],
      ['Entidad y área usuaria', 'La entidad organiza su contratación. El área usuaria formula el requerimiento técnico en coordinación con la DEC, verifica el cumplimiento de las obligaciones y emite la conformidad cuando corresponde. Un área técnica estratégica puede asumir el rol del área usuaria en los supuestos previstos.'],
      ['DEC, evaluadores y autoridades', 'La Dependencia Encargada de las Contrataciones gestiona el proceso desde el requerimiento hasta su culminación. Los evaluadores conducen la fase de selección en los supuestos establecidos. El titular y la autoridad de la gestión administrativa ejercen competencias atribuidas por la ley y su reglamento.'],
      ['RNP, SEACE y Pladicop', 'El Registro Nacional de Proveedores reúne información de proveedores. El SEACE sirve para registrar y dar publicidad a información de las contrataciones. La Pladicop es la plataforma digital prevista por la ley. El RNP distingue proveedores de bienes, servicios, ejecutores y consultores de obras.'],
      ['Tribunal de Contrataciones Públicas', 'Es el órgano resolutivo del OECE, con autonomía e independencia funcional. Aplica sanciones a proveedores y resuelve recursos en los supuestos atribuidos por la ley. Las controversias de ejecución contractual siguen los mecanismos previstos para esa etapa.'],
      ['Responsabilidad e integridad', 'Las personas que intervienen responden por sus propias actuaciones según el régimen aplicable. La decisión debe cumplir la norma, estar sustentada y buscar el uso eficiente de recursos. El Consejo Multisectorial citado en la sesión se estudia en el contexto del marco anterior de monitoreo del fraude y la corrupción.'],
    ],
    note: ['Actualización del material', 'La sigla OEC aparece en las diapositivas anteriores. El régimen de la Ley 32069 utiliza DEC. El OECE informa que la inscripción que otorga el RNP es de vigencia indeterminada desde abril de 2017 y exige mantener los datos actualizados.'],
    ref: 'Sesión OECE, diap. 2–16. Ley 32069, arts. 11, 12, 16 y 25. Orientación oficial del RNP.',
    flash: [
      ['¿Cuál es el nombre oficial del OECE?', 'Organismo Especializado para las Contrataciones Públicas Eficientes.'],
      ['¿Quién formula el requerimiento técnico de una compra?', 'El área usuaria, en coordinación con la DEC. Un área técnica estratégica puede asumir ese rol según el marco aplicable.'],
      ['¿Qué diferencia al RNP del SEACE?', 'El RNP registra información de proveedores. El SEACE registra y difunde información sobre contrataciones públicas.'],
      ['¿Cuánto dura la inscripción que otorga el RNP?', 'Tiene vigencia indeterminada desde abril de 2017. El proveedor debe mantener actualizada su información.'],
      ['¿Qué órgano puede imponer sanciones a proveedores en los supuestos que establece la ley?', 'El Tribunal de Contrataciones Públicas, órgano resolutivo del OECE con autonomía e independencia funcional.'],
    ],
  },
];

const studyCases = [
  {
    topic: 0, title: 'La asesora durante la emergencia', facts: 'Una asesora municipal trabaja ad honorem. Ante una inundación, la entidad le encarga coordinar información para atender a la población. ¿Puede ejercer función pública? ¿Qué deber ético entra en juego?',
    answer: ['Califica la actividad como función pública si la asesora actúa en nombre o al servicio de la entidad.', 'Explica que la Ley 27815 admite actividades temporales y honorarias.', 'Aplica el deber de responsabilidad a las tareas extraordinarias necesarias para mitigar la emergencia.', 'Concluye que el deber se ejerce dentro del marco de sus atribuciones y con respeto a los administrados.'],
  },
  {
    topic: 1, title: 'Agua todos los días, pero turbia', facts: 'El operador suministra agua a diario, pero varias mediciones incumplen los estándares. Además, cobra condiciones diferentes a dos usuarios en la misma situación. ¿Qué caracteres se afectan?',
    answer: ['Identifica un problema de regularidad por el incumplimiento del estándar de calidad.', 'Distingue ese defecto de la continuidad del suministro en el tiempo.', 'Identifica un problema de igualdad en el trato de usuarios comparables.', 'Explica que el Estado conserva la obligación de garantizar la prestación aunque la gestione un operador privado.'],
  },
  {
    topic: 2, title: 'Inspección y orden en el mercado', facts: 'Durante una inspección sanitaria, la entidad ordena retirar mercancía que genera un riesgo acreditado. Vencido el plazo, la retira materialmente con habilitación legal. ¿Cómo se clasifica cada actuación?',
    answer: ['Ubica la inspección en la policía administrativa preventiva.', 'Califica el mandato individual como orden administrativa.', 'Identifica el retiro forzoso como coacción material.', 'Revisa competencia, habilitación, motivación y relación entre el riesgo y el alcance de la medida.'],
  },
  {
    topic: 3, title: 'Un cambio en la prestación', facts: 'Se modifica un contrato público para atender una necesidad del servicio. La modificación beneficia económicamente a una de las partes y perjudica a la otra. ¿Qué debes revisar y qué principio aplicarías?',
    answer: ['Identifica el objeto contractual, la causal y la autoridad competente.', 'Comprueba el procedimiento y los límites aplicables a esa modificación.', 'Aplica el mantenimiento del equilibrio económico-financiero conforme al art. 63.2 de la Ley 32069.', 'Si se acredita el desequilibrio, explica la compensación de la parte beneficiada a la perjudicada.'],
  },
  {
    topic: 4, title: 'Compra de camiones recolectores', facts: 'Una municipalidad necesita camiones recolectores. Alguien pide que el OECE formule el requerimiento y señala que toda inscripción en el RNP dura un año. ¿Cómo responderías?',
    answer: ['El área usuaria formula el requerimiento en coordinación con la DEC, salvo que corresponda asumir ese rol a un área técnica estratégica.', 'La DEC gestiona la contratación de la entidad según el marco aplicable.', 'El OECE orienta y supervisa dentro de sus competencias y administra el RNP.', 'La inscripción que otorga el RNP tiene vigencia indeterminada. El proveedor debe mantener sus datos actualizados.'],
  },
  {
    topic: null, title: 'La limpieza pública como caso integrador', facts: 'La municipalidad encarga la recolección de residuos a un proveedor, inspecciona el cumplimiento del horario de disposición de basura y revisa después pagos indebidos. Identifica las materias del curso implicadas.',
    answer: ['Servicio público. La recolección satisface una necesidad colectiva y exige continuidad y regularidad.', 'OECE y contrato administrativo. La compra del servicio activa el proceso de contratación y la ejecución contractual.', 'Policía administrativa. La inspección busca el cumplimiento de reglas de salubridad. Una multa exige análisis sancionador propio.', 'Función pública. La revisión de pagos es control posterior. La responsabilidad se determina conforme a los hechos y al procedimiento aplicable.'],
  },
];

const studySources = [
  ['Constitución Política del Perú', 'https://www.congreso.gob.pe/constitucion-del-peru-y-reglamento/'],
  ['Código de Ética · Ley 27815', 'https://minedu.gob.pe/normatividad/leyes/Ley27815.php'],
  ['Sistema Nacional de Control · Ley 27785', 'https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/361328-27785'],
  ['Procedimiento Administrativo General · Ley 27444', 'https://www.gob.pe/institucion/minjus/informes-publicaciones/8441836-primera-edicion-oficial-del-texto-unico-ordenado-de-la-ley-n-27444-ley-del-procedimiento-administrativo-general-aprobado-por-el-decreto-supremo-n-006-2026-jus-actualizada-al-8-07-2026'],
  ['Tribunal Constitucional · Servicio público', 'https://tc.gob.pe/jurisprudencia/2024/00151-2021-AA.pdf#page=14'],
  ['Contrataciones públicas · Ley 32069 y reglamento', 'https://www.gob.pe/institucion/oece/colecciones/45029-ley-n-32069-ley-general-de-contrataciones-publicas-y-su-reglamento'],
  ['OECE · Vigencia de la inscripción en el RNP', 'https://www.gob.pe/460-renovar-registro-nacional-de-proveedores-rnp'],
];
