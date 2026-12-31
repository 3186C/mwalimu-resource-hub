
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const resourceArea = document.getElementById("resourceArea");
  if (!resourceArea) return;

  // =====================================
  // GOOGLE SHEETS CONNECTION
  // =====================================

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbw-1IBSsUXJfDc9hZKELvo4RSpiox_PTyn1TL08ic3v6KBMbN1C_LzBIWM94kkI6s_rYw/exec";

  const TEACHER_STORAGE_KEY = "mwalimu_teacher";

  function sendToSheet(data) {
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    }).catch(error => {
      console.error("Google Sheets submission failed:", error);
    });
  }

  function getRegisteredTeacher() {
    try {
      const saved = localStorage.getItem(TEACHER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      return null;
    }
  }

  // =====================================
  // THREE MASTER RESOURCE DOCUMENTS
  // =====================================

  const masterLinks = {
    "Schemes of Work":
      "https://docs.google.com/document/d/19wmdjVTK9f62KKX5B183mGxchRBx7gu7/edit",

    "Lesson Plans":
      "https://docs.google.com/document/d/1rl1jE5GRCUNiP39QYE0cEz2KWowaB66Q/edit",

    "Exams":
      "https://drive.google.com/file/d/1OOFNTYAW1Ekz1jGSH8QQLeIe3jZJ47x8/view"
  };

  // =====================================
  // GRADES
  // =====================================

  const grades = [
    "PP1", "PP2",
    "Grade 1", "Grade 2", "Grade 3",
    "Grade 4", "Grade 5", "Grade 6",
    "Grade 7", "Grade 8", "Grade 9",
    "Grade 10"
  ];

  const terms = ["Term 1", "Term 2", "Term 3"];

  // =====================================
  // LEARNING AREAS
  // =====================================

  const learningAreas = {
    "PP1": [
      "Language Activities",
      "Mathematical Activities",
      "Environmental Activities",
      "Psychomotor and Creative Activities",
      "Religious Education Activities"
    ],

    "PP2": [
      "Language Activities",
      "Mathematical Activities",
      "Environmental Activities",
      "Psychomotor and Creative Activities",
      "Religious Education Activities"
    ],

    "Grade 1": [
      "English", "Kiswahili", "Indigenous Languages",
      "Mathematics", "Environmental Activities",
      "Creative Activities", "Religious Education"
    ],

    "Grade 2": [
      "English", "Kiswahili", "Indigenous Languages",
      "Mathematics", "Environmental Activities",
      "Creative Activities", "Religious Education"
    ],

    "Grade 3": [
      "English", "Kiswahili", "Indigenous Languages",
      "Mathematics", "Environmental Activities",
      "Creative Activities", "Religious Education"
    ],

    "Grade 4": [
      "English", "Kiswahili", "Mathematics",
      "Science and Technology", "Agriculture",
      "Social Studies", "Creative Arts",
      "Religious Education", "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 5": [
      "English", "Kiswahili", "Mathematics",
      "Science and Technology", "Agriculture",
      "Social Studies", "Creative Arts",
      "Religious Education", "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 6": [
      "English", "Kiswahili", "Mathematics",
      "Science and Technology", "Agriculture",
      "Social Studies", "Creative Arts",
      "Religious Education", "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 7": [
      "English", "Kiswahili", "Mathematics",
      "Integrated Science", "Agriculture",
      "Social Studies", "Pre-Technical Studies",
      "Creative Arts and Sports", "Religious Education",
      "Indigenous Languages", "Foreign Languages"
    ],

    "Grade 8": [
      "English", "Kiswahili", "Mathematics",
      "Integrated Science", "Agriculture",
      "Social Studies", "Pre-Technical Studies",
      "Creative Arts and Sports", "Religious Education",
      "Indigenous Languages", "Foreign Languages"
    ],

    "Grade 9": [
      "English", "Kiswahili", "Mathematics",
      "Integrated Science", "Agriculture",
      "Social Studies", "Pre-Technical Studies",
      "Creative Arts and Sports", "Religious Education",
      "Indigenous Languages", "Foreign Languages"
    ]
  };

  // =====================================
  // GRADE 10 PATHWAYS
  // =====================================

  const grade10Subjects = {
    "STEM": [
      "Advanced Mathematics", "Biology", "Chemistry",
      "Physics", "Computer Studies", "Agriculture",
      "Geography", "General Science", "Technical Studies"
    ],

    "Social Sciences": [
      "History and Citizenship", "Geography",
      "Business Studies", "Economics",
      "Literature in English", "Languages",
      "Religious Education"
    ],

    "Arts and Sports Science": [
      "Music and Dance", "Theatre and Film",
      "Fine Arts", "Sports and Recreation",
      "Physical Education", "Literature in English"
    ]
  };

  // =====================================
  // BUILD RESOURCE DATABASE
  // =====================================

  const resources = [];

  Object.keys(masterLinks).forEach(type => {
    grades.forEach(grade => {
      terms.forEach(term => {
        resources.push({
          type,
          grade,
          term,
          subject: "All Learning Areas",
          year: "2027",
          title: `${grade} ${type} - ${term}`,
          link: masterLinks[type]
        });
      });
    });
  });

  // =====================================
  // TEACHER REGISTRATION
  // =====================================

  function showRegistration(type) {
    resourceArea.innerHTML = `
      <div class="resource-search-panel">

        <h2>Welcome to MWALIMU RESOURCE HUB</h2>

        <h3>FREE TEACHING RESOURCES</h3>

        <p>
          Please register once to access our free
          Schemes of Work, Lesson Plans and Examinations.
        </p>

        <form id="teacherRegistration">

          <label for="teacherName">Full Name</label>
          <input
            type="text"
            id="teacherName"
            name="fullName"
            required
            autocomplete="name"
          >

          <label for="teacherSchool">School Name</label>
          <input
            type="text"
            id="teacherSchool"
            name="school"
            required
          >

          <label for="teacherCounty">County</label>
          <input
            type="text"
            id="teacherCounty"
            name="county"
            required
          >

          <label for="teacherPhone">Phone Number</label>
          <input
            type="tel"
            id="teacherPhone"
            name="phone"
            required
            autocomplete="tel"
          >

          <label for="teacherEmail">Email Address</label>
          <input
            type="email"
            id="teacherEmail"
            name="email"
            required
            autocomplete="email"
          >

          <p>
            <label>
              <input
                type="checkbox"
                name="consent"
                required
              >
              I agree to have my details recorded for
              resource access tracking.
            </label>
          </p>

          <button
            type="submit"
            class="resource-search-button"
          >
            Register and Continue
          </button>

        </form>

        <p>
          Your registration is saved on this browser
          for future visits.
        </p>

      </div>
    `;

    const registrationForm =
      document.getElementById("teacherRegistration");

    registrationForm.addEventListener("submit", event => {
      event.preventDefault();

      const form = event.target;

      const teacher = {
        fullName: form.elements.fullName.value.trim(),
        school: form.elements.school.value.trim(),
        county: form.elements.county.value.trim(),
        phone: form.elements.phone.value.trim(),
        email: form.elements.email.value.trim()
      };

      if (
        !teacher.fullName ||
        !teacher.school ||
        !teacher.county ||
        !teacher.phone ||
        !teacher.email
      ) {
        alert("Please complete all registration fields.");
        return;
      }

      localStorage.setItem(
        TEACHER_STORAGE_KEY,
        JSON.stringify(teacher)
      );

      sendToSheet({
        activity: "Registration",
        ...teacher,
        resource: type
      });

      showResources(type);
    });
  }

  // =====================================
  // DISPLAY RESOURCE PAGE
  // =====================================

  function showResources(type) {
    window.currentResourceType = type;

    resourceArea.innerHTML = `
      <div class="resource-search-panel">

        <h2>${type}</h2>

        <div class="resource-controls">

          <label for="gradeSelect">Grade</label>

          <select id="gradeSelect" class="resource-select">
            <option value="">Choose Grade</option>

            ${grades.map(g =>
              `<option value="${g}">${g}</option>`
            ).join("")}

          </select>

          <div id="pathwayContainer" hidden>

            <label for="pathwaySelect">Grade 10 Pathway</label>

            <select id="pathwaySelect" class="resource-select">
              <option value="">Choose Pathway</option>
              <option value="STEM">STEM</option>
              <option value="Social Sciences">Social Sciences</option>
              <option value="Arts and Sports Science">
                Arts and Sports Science
              </option>
            </select>

          </div>

          <label for="subjectSelect">
            Learning Area / Subject
          </label>

          <select
            id="subjectSelect"
            class="resource-select"
            disabled
          >
            <option value="">Choose Learning Area</option>
          </select>

          <label for="termSelect">Term</label>

          <select id="termSelect" class="resource-select">

            <option value="">Choose Term</option>

            ${terms.map(term =>
              `<option value="${term}">${term}</option>`
            ).join("")}

          </select>

          <button
            type="button"
            id="searchButton"
            class="resource-search-button"
          >
            Search Resources
          </button>

        </div>

        <div id="results" class="resource-results"></div>

      </div>
    `;

    const gradeSelect =
      document.getElementById("gradeSelect");

    const pathwaySelect =
      document.getElementById("pathwaySelect");

    const subjectSelect =
      document.getElementById("subjectSelect");

    const pathwayContainer =
      document.getElementById("pathwayContainer");

    const results =
      document.getElementById("results");

    function populateSubjects(subjects) {
      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area</option>' +
        subjects.map(s =>
          `<option value="${s}">${s}</option>`
        ).join("");

      subjectSelect.disabled = subjects.length === 0;
    }

    gradeSelect.addEventListener("change", () => {

      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area</option>';

      subjectSelect.disabled = true;
      pathwaySelect.value = "";

      pathwayContainer.hidden =
        gradeSelect.value !== "Grade 10";

      if (gradeSelect.value !== "Grade 10") {
        populateSubjects(
          learningAreas[gradeSelect.value] || []
        );
      }

    });

    pathwaySelect.addEventListener("change", () => {

      populateSubjects(
        grade10Subjects[pathwaySelect.value] || []
      );

    });

    document.getElementById("searchButton")
      .addEventListener("click", searchResources);

    // =====================================
    // TRACK DOWNLOAD BUTTON CLICKS
    // =====================================

    results.addEventListener("click", event => {

      const downloadLink =
        event.target.closest("[data-resource-download]");

      if (!downloadLink) return;

      const teacher = getRegisteredTeacher();

      if (!teacher) {
        event.preventDefault();
        showRegistration(type);
        return;
      }

      sendToSheet({
        activity: "Download Click",
        ...teacher,
        resource: type,
        grade: downloadLink.dataset.grade,
        learningArea: downloadLink.dataset.subject,
        term: downloadLink.dataset.term
      });

    });
  }

  // =====================================
  // SEARCH RESOURCES
  // =====================================

  function searchResources() {

    const grade =
      document.getElementById("gradeSelect").value;

    const subject =
      document.getElementById("subjectSelect").value;

    const term =
      document.getElementById("termSelect").value;

    const pathway =
      document.getElementById("pathwaySelect").value;

    const results =
      document.getElementById("results");

    if (!grade || !subject || !term) {

      results.innerHTML =
        "<p>Please select your grade, learning area and term.</p>";

      return;
    }

    if (grade === "Grade 10" && !pathway) {

      results.innerHTML =
        "<p>Please select your Grade 10 pathway.</p>";

      return;
    }

    const matches = resources.filter(resource =>
      resource.type === window.currentResourceType &&
      resource.grade === grade &&
      resource.term === term
    );

    if (matches.length > 0) {

      results.innerHTML = matches.map(resource => `

        <div class="resource-card">

          <h3>${resource.title}</h3>

          <p>
            ${resource.grade} |
            ${subject} |
            ${term}
          </p>

          <p>${resource.year}</p>

          <a
            href="${resource.link}"
            target="_blank"
            rel="noopener noreferrer"
            data-resource-download="true"
            data-grade="${grade}"
            data-subject="${subject}"
            data-term="${term}"
          >
            Download Resource
          </a>

        </div>

      `).join("");

    } else {

      results.innerHTML =
        "<p>No resources uploaded yet. Check back soon!</p>";

    }
  }

  // =====================================
  // AUTOMATIC PAGE DETECTION
  // =====================================

  const page = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();

  const pageTypes = {
    "schemes.html": "Schemes of Work",
    "lessons.html": "Lesson Plans",
    "exams.html": "Exams"
  };

  if (pageTypes[page]) {

    const type = pageTypes[page];
    const teacher = getRegisteredTeacher();

    if (teacher) {
      showResources(type);
    } else {
      showRegistration(type);
    }

  }

  console.log(
    "MWALIMU RESOURCE HUB loaded successfully."
  );

});
