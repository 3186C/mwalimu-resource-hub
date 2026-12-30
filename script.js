
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const resourceArea = document.getElementById("resourceArea");

  if (!resourceArea) return;

  const resources = [
    {
      type: "Schemes of Work",
      grade: "Grade 9",
      subject: "Mathematics",
      term: "Term 1",
      year: "2027",
      title: "Grade 9 Mathematics Scheme of Work",
      link: "#"
    }
  ];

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

  const grades = [
    "PP1", "PP2",
    "Grade 1", "Grade 2", "Grade 3",
    "Grade 4", "Grade 5", "Grade 6",
    "Grade 7", "Grade 8", "Grade 9",
    "Grade 10"
  ];

  // OPEN A RESOURCE CATEGORY
  window.showResources = function(type) {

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
            <label for="pathwaySelect">Pathway</label>
            <select id="pathwaySelect" class="resource-select">
              <option value="">Choose Pathway</option>
              <option value="STEM">STEM</option>
              <option value="Social Sciences">Social Sciences</option>
              <option value="Arts and Sports Science">
                Arts and Sports Science
              </option>
            </select>
          </div>

          <label for="subjectSelect">Learning Area</label>
          <select id="subjectSelect" class="resource-select" disabled>
            <option value="">Choose Learning Area</option>
          </select>

          <label for="termSelect">Term</label>
          <select id="termSelect" class="resource-select">
            <option value="">Choose Term</option>
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Term 3">Term 3</option>
          </select>

          <button type="button" id="searchButton"
            class="resource-search-button">
            Search Resources
          </button>

        </div>

        <div id="results" class="resource-results"></div>
      </div>
    `;

    const gradeSelect = document.getElementById("gradeSelect");
    const pathwaySelect = document.getElementById("pathwaySelect");
    const subjectSelect = document.getElementById("subjectSelect");
    const pathwayContainer = document.getElementById("pathwayContainer");

    function populateSubjects(subjects) {
      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area</option>' +
        subjects.map(subject =>
          `<option value="${subject}">${subject}</option>`
        ).join("");

      subjectSelect.disabled = subjects.length === 0;
    }

    gradeSelect.addEventListener("change", () => {
      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area</option>';
      subjectSelect.disabled = true;
      pathwaySelect.value = "";

      pathwayContainer.hidden = gradeSelect.value !== "Grade 10";

      if (gradeSelect.value !== "Grade 10") {
        populateSubjects(learningAreas[gradeSelect.value] || []);
      }
    });

    pathwaySelect.addEventListener("change", () => {
      populateSubjects(grade10Subjects[pathwaySelect.value] || []);
    });

    document.getElementById("searchButton")
      .addEventListener("click", searchResources);
  };

  // SEARCH
  function searchResources() {
    const grade = document.getElementById("gradeSelect").value;
    const subject = document.getElementById("subjectSelect").value;
    const term = document.getElementById("termSelect").value;
    const pathway = document.getElementById("pathwaySelect")?.value || "";
    const results = document.getElementById("results");

    if (!grade || !subject || !term) {
      results.innerHTML = "<p>Please complete all selections.</p>";
      return;
    }

    if (grade === "Grade 10" && !pathway) {
      results.innerHTML = "<p>Please choose a pathway.</p>";
      return;
    }

    const matches = resources.filter(r =>
      r.type === window.currentResourceType &&
      r.grade === grade &&
      r.subject === subject &&
      r.term === term &&
      (grade !== "Grade 10" || !r.pathway || r.pathway === pathway)
    );

    results.innerHTML = matches.length
      ? matches.map(r => `
          <div class="resource-card">
            <h3>${r.title}</h3>
            <p>${r.grade} | ${r.subject} | ${r.term}</p>
            <p>${r.year}</p>
            <a href="${r.link}">Download Resource</a>
          </div>
        `).join("")
      : "<p>No resources available yet.</p>";
  }

  // AUTOMATIC PAGE LOADING
  const page = window.location.pathname.split("/").pop();

  const pageTypes = {
    "schemes.html": "Schemes of Work",
    "lessons.html": "Lesson Plans",
    "exams.html": "Exams"
  };

  if (pageTypes[page]) {
    window.showResources(pageTypes[page]);
  }

});
