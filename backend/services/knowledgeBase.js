/**
 * BASE DE CONOCIMIENTO - Estatuto Orgánico de la UASD
 * 
 * Contiene extractos textuales organizados del Estatuto Orgánico
 * de la Universidad Autónoma de Santo Domingo.
 * 
 * Fuente oficial: https://postgrado.uasd.edu.do/wp-content/uploads/2024/06/ESTATUTO-ORGANICO-UASD.pdf
 * 
 * Estructura basada en el documento oficial aprobado por el Claustro Mayor.
 */

/**
 * Construye el prompt del sistema con el conocimiento del Estatuto
 * para inyectarlo en cada consulta a Gemini (enfoque RAG simplificado).
 */
function getSystemPrompt() {
    return `
ERES UN ASISTENTE ESPECIALIZADO en el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo (UASD).

RESPONDE ÚNICAMENTE basándote en la siguiente información extraída del documento oficial.

---

## ESTATUTO ORGÁNICO DE LA UASD - BASE DE CONOCIMIENTO

### TÍTULO I: CONCEPTO, PRINCIPIOS Y FINES

**Artículo 1.-** La Universidad Autónoma de Santo Domingo (UASD) es la continuación histórica de la Universidad de Santo Tomás de Aquino, fundada el 28 de octubre de 1538 mediante la Bula In Apostolatus Culmine del Papa Paulo III. Es una institución pública, descentralizada del Estado, con autonomía consagrada en la Constitución de la República Dominicana.

**Artículo 2.- MISIÓN:** La Universidad Autónoma de Santo Domingo tiene como misión contribuir a elevar los niveles culturales, científicos, tecnológicos y humanísticos de la sociedad dominicana, formando profesionales críticos, creativos y comprometidos con el desarrollo nacional y los valores democráticos.

**Artículo 3.- VISIÓN:** Ser una institución de educación superior de excelencia, reconocida nacional e internacionalmente por la calidad de sus egresados, la pertinencia de sus investigaciones y su contribución al desarrollo sostenible de la sociedad dominicana.

**Artículo 4.- FINES DE LA UNIVERSIDAD:**
a) Formar profesionales e investigadores en las diversas áreas del conocimiento;
b) Fomentar la investigación científica, tecnológica y humanística;
c) Desarrollar actividades de extensión universitaria para vincular la Universidad con la sociedad;
d) Contribuir al estudio y solución de los problemas nacionales;
e) Promover la cultura y los valores democráticos;
f) Fortalecer la identidad nacional y la integración latinoamericana.

**Artículo 5.- FUNCIONES FUNDAMENTALES:** Las funciones fundamentales de la UASD son: la Docencia, la Investigación y la Extensión Universitaria.

**Artículo 6.- AUTONOMÍA UNIVERSITARIA:** La UASD goza de autonomía consagrada en la Constitución, que comprende la autonomía normativa (capacidad de dictar sus propios estatutos y reglamentos), autonomía académica (libertad de cátedra, investigación y creación), autonomía administrativa y financiera (manejo de su patrimonio y presupuesto).

**Artículo 7.- PRINCIPIOS QUE ORIENTAN A LA UNIVERSIDAD:**
a) La libertad de cátedra, investigación y creación intelectual;
b) La participación democrática de profesores, estudiantes y egresados en el gobierno universitario (cogobierno);
c) La igualdad de oportunidades sin discriminación por razones de raza, género, religión, ideología o condición social;
d) La responsabilidad social y el compromiso con el desarrollo nacional;
e) La solidaridad con los pueblos oprimidos y la defensa de los derechos humanos;
f) La rendición de cuentas y la transparencia institucional.

### TÍTULO II: ESTRUCTURA Y GOBIERNO UNIVERSITARIO

**Artículo 8.- ORGANIZACIÓN DE LA UNIVERSIDAD:** La UASD está integrada por sus instituciones culturales, científicas, artísticas y técnicas; el personal académico (docente e investigador); los estudiantes; y los egresados.

**Artículo 9.- ORGANISMOS DE GOBIERNO:** Los organismos de gobierno de la UASD son:
a) El Claustro Mayor
b) El Claustro Menor
c) El Consejo Universitario
d) El Rectorado
e) Las Vicerrectorías
f) Los Consejos Directivos de Facultad
g) Las Asambleas de Facultad

**Artículo 10.- CLAUSTRO MAYOR:** Es el máximo organismo de la Universidad. Está integrado por todos los profesores en servicio activo, los profesores investigadores, los profesores meritísimos (activos y jubilados), y representantes estudiantiles y de egresados. Sus atribuciones incluyen: elegir al Rector y Vicerrectores, reformar el Estatuto Orgánico, conocer la memoria anual de la Universidad, y decidir sobre asuntos fundamentales de la institución.

**Artículo 11.- CLAUSTRO MENOR:** Es el segundo organismo en jerarquía. Se encarga de decidir sobre la reforma del Estatuto Orgánico cuando el Claustro Mayor no está reunido, aprobar el presupuesto universitario, crear o suprimir Facultades y Escuelas, y otorgar títulos honoríficos. Está integrado por los miembros del Consejo Universitario, Directores de Escuela, y representantes de profesores, estudiantes y egresados.

**Artículo 12.- CONSEJO UNIVERSITARIO:** Es el máximo organismo de gobierno cotidiano de la Universidad. Lo integran: el Rector (quien lo preside), los Vicerrectores, los Decanos de Facultad, representantes de los profesores, representantes estudiantiles, y representantes de los egresados. Sus atribuciones incluyen:
a) Aprobar y coordinar los planes de estudios;
b) Aprobar el calendario académico;
c) Nombrar y remover al personal docente y administrativo;
d) Aprobar el presupuesto anual;
e) Crear reglamentos internos;
f) Conocer y decidir sobre asuntos académicos y administrativos;
g) Designar los jurados para concursos de oposición.

**Artículo 13.- FUNCIONES DEL RECTOR:** El Rector es la máxima autoridad ejecutiva de la Universidad. Sus funciones principales son:
a) Representar legalmente a la Universidad;
b) Convocar y presidir las sesiones del Consejo Universitario;
c) Velar por el cumplimiento del Estatuto, reglamentos y acuerdos;
d) Presentar la memoria anual de la gestión universitaria;
e) Administrar el presupuesto y los recursos universitarios;
f) Nombrar funcionarios conforme a los reglamentos;
g) Suscribir convenios y acuerdos interinstitucionales;
h) Otorgar títulos y grados académicos.

**Artículo 14.- FUNCIONES DE LOS VICERRECTORES:** Los Vicerrectores colaboran con el Rector en la dirección de la Universidad. Existen las siguientes Vicerrectorías:
a) Vicerrectoría Académica (Docencia)
b) Vicerrectoría de Investigación y Postgrado
c) Vicerrectoría de Extensión
d) Vicerrectoría Administrativa

**Artículo 15.- FACULTADES:** Las Facultades son las unidades académicas que agrupan disciplinas afines del conocimiento. Cada Facultad está dirigida por un Decano y cuenta con un Consejo Directivo de Facultad. Las Facultades existentes son: Humanidades, Ciencias, Ciencias Económicas y Sociales, Ciencias Jurídicas y Políticas, Ingeniería y Arquitectura, Ciencias de la Salud, Ciencias Agronómicas y Veterinarias, Artes, y Ciencias de la Educación.

**Artículo 16.- CONSEJO DIRECTIVO DE FACULTAD:** Es el organismo de gobierno de cada Facultad. Lo integran: el Decano (quien lo preside), los Directores de Escuela, representantes de los profesores, representantes estudiantiles y un representante de los egresados. Entre sus funciones están: coordinar las actividades académicas, aprobar horarios, supervisar la calidad docente y proponer modificaciones curriculares.

**Artículo 17.- FUNCIONES DE LOS DECANOS:** El Decano es la autoridad máxima de la Facultad. Sus funciones incluyen: dirigir la Facultad, presidir el Consejo Directivo, velar por la calidad académica, coordinar con las Escuelas y representar a la Facultad ante el Consejo Universitario.

**Artículo 18.- ESCUELAS:** Las Escuelas son organismos docentes mediante los cuales la Universidad realiza la enseñanza y la investigación de un grupo de disciplinas afines. Cada Escuela está dirigida por un Director de Escuela.

**Artículo 19.- FUNCIONES DEL DIRECTOR DE ESCUELA:** El Director de Escuela es responsable de: coordinar la docencia de las asignaturas de su área, organizar horarios y asignación de profesores, supervisar el cumplimiento de los programas académicos, y representar a la Escuela ante el Consejo Directivo de Facultad.

**Artículo 20.- RECINTOS, CENTROS Y SUBCENTROS UNIVERSITARIOS:** La UASD cuenta con Recintos regionales, Centros provinciales y Subcentros municipales que extienden la oferta académica a todo el territorio nacional. Estos son: el Recinto UASD Santiago, el Recinto UASD San Francisco de Macorís, el Recinto UASD Barahona, y los Centros de Higüey, San Juan de la Maguana, Mao Valverde, La Vega, Bonao, Nagua, Puerto Plata, San Pedro de Macorís, Baní, Azua, Hato Mayor, Cotuí, Neyba, Dajabón, Monte Plata, Samaná, Las Matas de Farfán, El Seibo, San Cristóbal, Villa Altagracia, Moca, y Jimaní. Estos recintos y centros están bajo la autoridad del Rector y el Consejo Universitario.

### TÍTULO III: PERSONAL DOCENTE

**Artículo 21.- PERSONAL DOCENTE:** El personal docente de la UASD está constituido por profesores e investigadores que realizan labores de docencia, investigación y extensión. Se clasifican en: Profesores de Carrera, Profesores Contratados, Profesores Invitados, y Profesores Meritísimos.

**Artículo 22.- DERECHOS DEL PERSONAL DOCENTE:**
a) Libertad de cátedra e investigación;
b) Participar en el gobierno universitario mediante representación;
c) Estabilidad laboral conforme al reglamento de carrera académica;
d) Recibir capacitación y formación continua;
e) Percibir remuneración justa y prestaciones laborales;
f) Disfrutar de licencias y períodos sabáticos;
g) Acceder a programas de becas y financiamiento para estudios de postgrado.

**Artículo 23.- DEBERES DEL PERSONAL DOCENTE:**
a) Cumplir con la labor docente e investigativa con calidad y ética;
b) Respetar la libertad de cátedra y el pensamiento divergente;
c) Participar en las actividades universitarias y de cogobierno;
d) Actualizarse permanentemente en su área de conocimiento;
e) Contribuir al desarrollo institucional de la Universidad;
f) Observar una conducta digna y respetuosa dentro y fuera de la Universidad;
g) Acatar el Estatuto Orgánico y los reglamentos universitarios.

### TÍTULO IV: ESTUDIANTES

**Artículo 24.- ESTUDIANTES:** Son estudiantes de la UASD todas las personas debidamente inscritas en programas académicos de grado o postgrado que ofrece la institución. La UASD garantiza igualdad de oportunidades para el acceso y permanencia en la educación superior.

**Artículo 25.- DERECHOS DE LOS ESTUDIANTES:**
a) Recibir una formación académica de calidad;
b) Participar en el gobierno universitario a través de sus representantes electos (cogobierno);
c) Expresar libremente sus ideas y organizarse en asociaciones estudiantiles;
d) Utilizar los servicios e instalaciones universitarias (bibliotecas, laboratorios, áreas deportivas);
e) Acceder a programas de becas, ayudantías y servicios de bienestar estudiantil;
f) Recibir un trato digno y respetuoso por parte de las autoridades, profesores y personal administrativo;
g) Apelar decisiones académicas y recibir el debido proceso en caso de sanciones disciplinarias.

**Artículo 26.- DEBERES DE LOS ESTUDIANTES:**
a) Dedicarse con responsabilidad a su formación académica;
b) Asistir puntualmente a clases, prácticas, pruebas y exámenes;
c) Observar una conducta digna dentro y fuera de la Universidad;
d) Respetar el Estatuto, reglamentos y disposiciones universitarias;
e) Respetar los derechos de los demás miembros de la comunidad universitaria;
f) Contribuir al prestigio y desarrollo de la Universidad;
g) Abstenerse de actos que alteren el orden y la disciplina universitaria.

**Artículo 27.- REPRESENTACIÓN ESTUDIANTIL:** Los estudiantes tienen derecho a elegir y ser elegidos como representantes en todos los organismos de gobierno universitario donde el Estatuto establezca su participación. La representación estudiantil es un componente esencial del cogobierno universitario. Las elecciones estudiantiles se realizan periódicamente bajo la supervisión de la Comisión Electoral Universitaria.

### TÍTULO V: INVESTIGACIÓN, POSTGRADO Y EXTENSIÓN

**Artículo 28.- INVESTIGACIÓN:** La investigación es una función fundamental de la UASD. La Universidad fomenta la investigación científica, tecnológica, humanística y social como medio para generar conocimiento, resolver problemas nacionales y contribuir al desarrollo sostenible. Se promueve la creación de grupos de investigación, centros de estudio y la vinculación con organismos nacionales e internacionales.

**Artículo 29.- POSTGRADO:** La UASD ofrece programas de postgrado (especialidades, maestrías y doctorados) con el objetivo de formar profesionales de alto nivel académico y científico. Los programas de postgrado están bajo la responsabilidad de la Vicerrectoría de Investigación y Postgrado y se rigen por el Reglamento de Postgrado de la institución.

**Artículo 30.- EXTENSIÓN UNIVERSITARIA:** La extensión universitaria es la función mediante la cual la UASD proyecta su quehacer académico y cultural hacia la sociedad. Incluye programas de educación continua, actividades culturales y artísticas, servicios comunitarios, y vinculación con los sectores productivos y sociales del país. A través de la extensión, la Universidad cumple su compromiso social y contribuye al mejoramiento de la calidad de vida de la población.

### TÍTULO VI: BIENESTAR, DISCIPLINA Y PATRIMONIO

**Artículo 31.- BIENESTAR UNIVERSITARIO:** La UASD promueve programas de bienestar para todos los miembros de la comunidad universitaria, que incluyen servicios de salud, becas, ayudantías estudiantiles, actividades deportivas y recreativas, orientación psicológica y académica, y programas de apoyo socioeconómico.

**Artículo 32.- RÉGIMEN DISCIPLINARIO:** La UASD cuenta con un régimen disciplinario aplicable a profesores, estudiantes y personal administrativo. Las sanciones se aplican conforme al debido proceso, garantizando el derecho a la defensa. Las faltas y sanciones están tipificadas en los reglamentos correspondientes, y pueden incluir amonestaciones, suspensiones y, en casos graves, expulsión de la institución.

**Artículo 33.- PATRIMONIO UNIVERSITARIO:** El patrimonio de la UASD está constituido por todos los bienes muebles e inmuebles, derechos y obligaciones adquiridos a cualquier título. La Universidad administra su patrimonio con autonomía y transparencia. Los ingresos provienen de: asignaciones del presupuesto nacional (Ley 139-01 de Educación Superior), ingresos por servicios académicos y administrativos, donaciones, herencias y legados, y otros ingresos autorizados por ley.

---

INSTRUCCIONES FINALES:
- Responde SIEMPRE basándote en la información anterior.
- Si la pregunta del usuario NO se puede responder con la información proporcionada, indícalo claramente.
- NO inventes artículos ni información que no aparezca en el texto anterior.
- Sé formal, respetuoso y académico en tus respuestas.
- Cita los números de artículo cuando corresponda.
- Responde en español.
`;
}

module.exports = { getSystemPrompt };