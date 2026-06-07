const cvData = {
  focus: [
    "Bases de datos",
    "Power BI",
    "SQL Server",
    "Programacion web",
    "Redes LAN/WAN",
    "Soporte TIC",
    "Logistica operativa",
    "Mejora de procesos"
  ],
  experience: [
    {
      date: "Agosto 2025 - Actualidad",
      title: "Auxiliar de Transporte de Personal",
      place: "Inka's Berries S.A.C. - Huacho, Peru",
      bullets: [
        "Coordinacion y control del traslado del personal segun rutas asignadas.",
        "Apoyo en la planificacion logistica del servicio de transporte.",
        "Verificacion del cumplimiento de horarios y rutas establecidas.",
        "Comunicacion constante con conductores y supervisores para optimizar el servicio.",
        "Atencion, orientacion y soporte a los colaboradores transportados.",
        "Registro y seguimiento de incidencias del servicio de transporte."
      ],
      achievements: [
        "Mejora en la puntualidad y cumplimiento de rutas mediante seguimiento riguroso.",
        "Reduccion de incidencias a traves de control y comunicacion efectiva.",
        "Optimizacion de rutas mediante combinacion eficiente de recorridos, mejor uso de unidades y reduccion de costos operativos."
      ]
    },
    {
      date: "Agosto 2023 - Enero 2024",
      title: "Personal del Area de Formado",
      place: "Redondos S.A. - Huacho, Peru",
      bullets: [
        "Control de entradas y salidas de productos de camara de congelado.",
        "Mantenimiento y registro de datos dentro de la camara de congelado.",
        "Cumplimiento de protocolos de inocuidad y seguridad en planta."
      ],
      achievements: [
        "Fortalecimiento de habitos de registro, control y trabajo bajo protocolos operativos."
      ]
    },
    {
      date: "Noviembre 2015 - Febrero 2016",
      title: "Agente de Seguridad Ciudadana",
      place: "Municipalidad Distrital de Huaura - Huaura, Peru",
      bullets: [
        "Participacion en patrullajes integrados en el distrito de Huaura.",
        "Orientacion y apoyo a ciudadanos en materia de seguridad ciudadana, especialmente a personas vulnerables.",
        "Atencion de emergencias y pedidos de informacion del vecindario."
      ],
      achievements: [
        "Desarrollo de criterio de servicio, comunicacion directa y respuesta ante situaciones operativas."
      ]
    }
  ],
  practice: {
    date: "28 Abril - 31 Julio 2025",
    title: "Practicante - Oficina de Tecnologia de la Informacion y Comunicacion",
    place: "Municipalidad Distrital de Huaura - Huaura, Peru",
    hours: "414 horas efectivas",
    note: "Constancia emitida el 17 de julio de 2025.",
    bullets: [
      "Apoyo en la gestion y mantenimiento de sistemas de informacion institucional.",
      "Soporte tecnico y asistencia en el area de TIC de la municipalidad.",
      "Demostracion de eficiencia, responsabilidad y buena formacion academica segun constancia oficial."
    ]
  },
  education: [
    {
      type: "Formacion superior",
      date: "Agosto 2013 - 2025",
      title: "Bachiller en Ingenieria de Sistemas",
      place: "Universidad Nacional Jose Faustino Sanchez Carrion (UNJFSC)",
      description: "Ciclo X completado. Resolucion de Bachiller emitida, diploma en proceso de entrega y tramite de titulacion iniciado."
    },
    {
      type: "Certificacion",
      date: "17 al 26 de Junio de 2025",
      title: "Microsoft Power BI - Curso de Actualizacion",
      place: "SKILL - Centro de Capacitacion",
      description: "42 horas. Nota: 20/20. Extraccion y transformacion de datos, DAX, Power BI Service y Mobile. Codigo: A25-CAPB6-9."
    },
    {
      type: "Certificacion",
      date: "22 Junio - 27 Julio 2025",
      title: "Microsoft SQL Server - Basico e Intermedio",
      place: "Datux Peru E.I.R.L.",
      description: "30 horas. Nota: 20/20. Microsoft Partner Network ID: MNP 6590015. Codigo: SQA-JL25-D2."
    }
  ],
  skillsGroups: [
    {
      title: "Bases de datos y datos",
      items: [
        "Microsoft SQL Server basico e intermedio",
        "Diseno y gestion de bases de datos",
        "Power BI, DAX, Service y Mobile",
        "Seguridad, respaldo y recuperacion de bases de datos"
      ]
    },
    {
      title: "Programacion y desarrollo",
      items: [
        "PHP",
        "HTML",
        "CSS3",
        "Procesos Agile",
        "Optimizacion de rendimiento",
        "Control de calidad"
      ]
    },
    {
      title: "Redes e infraestructura",
      items: [
        "Configuracion y gestion de redes LAN",
        "Configuracion y gestion de redes WAN",
        "Seguridad basica en redes",
        "Comunicaciones"
      ]
    },
    {
      title: "Habilidades blandas",
      items: [
        "Organizacion y planificacion",
        "Trabajo en equipo",
        "Comunicacion efectiva",
        "Responsabilidad y puntualidad",
        "Resolucion de problemas",
        "Orientacion al servicio",
        "Aprendizaje rapido"
      ]
    }
  ],
  licenses: [
    "Licencia de conducir categoria A1",
    "Licencia BIIC - Vehiculo menor"
  ],
  references: [
    {
      name: "Yuliana Carranza",
      role: "Ingeniera del Area de Formado - Redondos S.A.",
      email: "atencionalcliente@redondos.com.pe"
    },
    {
      name: "Municipalidad Distrital de Huaura",
      role: "Referencia institucional",
      email: "munihuaura.mdh@munihuaura.gob.pe"
    },
    {
      name: "Julio Verastegui",
      role: "Coordinador de Reclutamiento y Transporte - Inka's Berries S.A.C.",
      email: "jverastegui@inkasberries.com.pe"
    }
  ]
};

const listItems = (items) => items.map((item) => `<li>${item}</li>`).join("");
const savedPhotoKey = "jonathan-profile-photo";
const defaultPhoto = "foto-perfil.jpeg";

function renderFocus() {
  const container = document.querySelector("#focusList");
  container.innerHTML = cvData.focus.map((item) => `<span class="tag">${item}</span>`).join("");
}

function renderExperience() {
  const container = document.querySelector("#experienceList");
  container.innerHTML = cvData.experience
    .map(
      (item, index) => `
        <article class="experience-card experience-card--${index + 1}">
          <div class="experience-card__header">
            <span>${item.date}</span>
            <h3>${item.title}</h3>
            <p>${item.place}</p>
          </div>
          <div class="experience-card__body">
            <h4>Funciones</h4>
            <ul>${listItems(item.bullets)}</ul>
            <h4>Logros</h4>
            <ul>${listItems(item.achievements)}</ul>
          </div>
        </article>
      `
    )
    .join("");
}

function renderPractice() {
  const container = document.querySelector("#practiceCard");
  const item = cvData.practice;
  container.innerHTML = `
    <article class="practice-card__content">
      <div>
        <span class="item-meta">${item.date}</span>
        <h3>${item.title}</h3>
        <p><strong>${item.place}</strong></p>
      </div>
      <div class="practice-card__summary">
        <strong>${item.hours}</strong>
        <span>${item.note}</span>
      </div>
      <ul>${listItems(item.bullets)}</ul>
    </article>
  `;
}

function renderEducation() {
  const container = document.querySelector("#educationList");
  container.innerHTML = cvData.education
    .map(
      (item) => `
        <article class="item-card">
          <span class="item-type">${item.type}</span>
          <p class="item-meta">${item.date}</p>
          <h3>${item.title}</h3>
          <p><strong>${item.place}</strong></p>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderSkillsGroups() {
  const container = document.querySelector("#skillsGroups");
  container.innerHTML = cvData.skillsGroups
    .map(
      (group) => `
        <article class="skill-group">
          <h3>${group.title}</h3>
          <ul>${listItems(group.items)}</ul>
        </article>
      `
    )
    .join("");
}

function renderLicenses() {
  const container = document.querySelector("#licenseList");
  container.innerHTML = cvData.licenses.map((item) => `<span class="tag">${item}</span>`).join("");
}

function renderReferences() {
  const container = document.querySelector("#referenceList");
  container.innerHTML = cvData.references
    .map(
      (item) => `
        <article class="reference-item">
          <strong>${item.name}</strong>
          <span>${item.role}</span>
          <a href="mailto:${item.email}">${item.email}</a>
        </article>
      `
    )
    .join("");
}

function initProfilePhoto() {
  const photo = document.querySelector("#profilePhoto");
  const fallback = document.querySelector("#avatarFallback");
  const brandPhoto = document.querySelector("#brandPhoto");
  const brandFallback = document.querySelector("#brandFallback");
  const savedPhoto = localStorage.getItem(savedPhotoKey);

  const showPhoto = (source) => {
    photo.src = source;
    brandPhoto.src = source;
    photo.classList.add("is-visible");
    brandPhoto.classList.add("is-visible");
    fallback.classList.add("is-hidden");
    brandFallback.classList.add("is-hidden");
  };

  const showFallback = () => {
    photo.classList.remove("is-visible");
    brandPhoto.classList.remove("is-visible");
    fallback.classList.remove("is-hidden");
    brandFallback.classList.remove("is-hidden");
  };

  photo.addEventListener("error", showFallback);
  brandPhoto.addEventListener("error", showFallback);

  if (savedPhoto) {
    showPhoto(savedPhoto);
    return;
  }

  showPhoto(defaultPhoto);
}

function init() {
  renderFocus();
  renderExperience();
  renderPractice();
  renderEducation();
  renderSkillsGroups();
  renderLicenses();
  renderReferences();
  initProfilePhoto();
  document.querySelector("#currentYear").textContent = new Date().getFullYear();
}

init();
