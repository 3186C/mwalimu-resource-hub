
// ======================================
// MWALIMU RESOURCE HUB
// CBE RESOURCE SEARCH SYSTEM
// PP1 - GRADE 10
// ======================================

document.addEventListener("DOMContentLoaded", () => {

  const resourceArea = document.getElementById("resourceArea");

  // RESOURCE DATABASE
  // Add uploaded resources here as they become available.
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

  // CBE LEARNING AREAS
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
      "English",
      "Kiswahili",
      "Indigenous Languages",
      "Mathematics",
      "Environmental Activities",
      "Creative Activities",
      "Religious Education (CRE/IRE/HRE)"
    ],

    "Grade 2": [
      "English",
      "Kiswahili",
      "Indigenous Languages",
      "Mathematics",
      "Environmental Activities",
      "Creative Activities",
      "Religious Education (CRE/IRE/HRE)"
    ],

    "Grade 3": [
      "English",
      "Kiswahili",
      "Indigenous Languages",
      "Mathematics",
      "Environmental Activities",
      "Creative Activities",
      "Religious Education (CRE/IRE/HRE)"
    ],

    "Grade 4": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Science and Technology",
      "Agriculture",
      "Social Studies",
      "Creative Arts",
      "Religious Education (CRE/IRE/HRE)",
      "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 5": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Science and Technology",
      "Agriculture",
      "Social Studies",
      "Creative Arts",
      "Religious Education (CRE/IRE/HRE)",
      "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 6": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Science and Technology",
      "Agriculture",
      "Social Studies",
      "Creative Arts",
      "Religious Education (CRE/IRE/HRE)",
      "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 7": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Integrated Science",
      "Agriculture",
      "Social Studies",
      "Pre-Technical Studies",
      "Creative Arts and Sports",
      "Religious Education (CRE/IRE/HRE)",
      "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 8": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Integrated Science",
      "Agriculture",
      "Social Studies",
      "Pre-Technical Studies",
      "Creative Arts and Sports",
      "Religious Education (CRE/IRE/HRE)",
      "Indigenous Languages",
      "Foreign Languages"
    ],

    "Grade 9": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Integrated Science",
      "Agriculture",
      "Social Studies",
      "Pre-Technical Studies",
      "Creative Arts and Sports",
      "Religious Education (CRE/IRE/HRE)",
      "Indigenous Languages",
      "Foreign Languages"
    ]
  };

  // GRADE 10 SENIOR SCHOOL PATHWAYS
  const grade10Subjects = {
    "STEM": [
      "Advanced Mathematics",
      "Biology",
      "Chemistry",
      "Physics",
      "Computer Studies",
      "Agriculture",
      "Geography",
      "General Science",
      "Technical Studies"
    ],

    "Social Sciences": [
      "History and Citizenship",
      "Geography",
      "Business Studies",
      "Economics",
      "Literature in English",
      "Languages",
      "Religious Education"
    ],

    "Arts and Sports Science": [
      "Music and Dance",
      "Theatre and Film",
      "Fine Arts",
      "Sports and Recreation",
      "Physical Education",
      "Literature in English"
    ]
  };

  const grades = [
    "PP1", "PP2",
    "Grade 1", "Grade 2", "Grade 3",
    "Grade 4", "Grade 5", "Grade 6",
    "Grade 7", "Grade 8", "Grade 9",
    "Grade 10"
  ];

  // SHOW RESOURCE SEARCH
  window.showResources = function(type) {

    window.currentResourceType = type;

    if (!resourceArea) return;

    resourceArea.innerHTML = `
      <div class="resource-search-panel">

        <h2>${type}</h2>

        <p>
          Find CBE resources from PP1 to Grade 10.
          Select your grade, learning area and term.
        </p>

        <div class="resource-controls">

          <label for="gradeSelect">SELECT GRADE</label>

          <select id="gradeSelect" class="resource-select">
            <option value="">Choose Grade</option>
            ${grades.map(g =>
              `<option value="${g}">${g}</option>`
            ).join("")}
          </select>

          <div id="pathwayContainer" hidden>
            <label for="pathwaySelect">SELECT GRADE 10 PATHWAY</label>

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
            SELECT LEARNING AREA / SUBJECT
          </label>

          <select id="subjectSelect" class="resource-select" disabled>
            <option value="">Choose Learning Area / Subject</option>
          </select>

          <label for="termSelect">SELECT TERM</label>

          <select id="termSelect" class="resource-select">
            <option value="">Choose Term</option>
            <option>Term 1</option>
            <option>Term 2</option>
            <option>Term 3</option>
          </select>

          <button id="searchButton" class="resource-search-button">
            SEARCH RESOURCES
          </button>

        </div>

        <div id="results" class="resource-results"></div>

      </div>
    `;

    const gradeSelect = document.getElementById("gradeSelect");
    const pathwaySelect = document.getElementById("pathwaySelect");
    const subjectSelect = document.getElementById("subjectSelect");
    const pathwayContainer = document.getElementById("pathwayContainer");

    // CHANGE AVAILABLE LEARNING AREAS WHEN GRADE CHANGES
    gradeSelect.addEventListener("change", () => {

      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area / Subject</option>';

      subjectSelect.disabled = true;

      if (gradeSelect.value === "Grade 10") {

        pathwayContainer.hidden = false;

      } else {

        pathwayContainer.hidden = true;
        pathwaySelect.value = "";

        const subjects = learningAreas[gradeSelect.value] || [];

        populateSubjects(subjects);
      }
    });

    // CHANGE GRADE 10 SUBJECTS WHEN PATHWAY CHANGES
    pathwaySelect.addEventListener("change", () => {

      const subjects = grade10Subjects[pathwaySelect.value] || [];

      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area / Subject</option>';

      populateSubjects(subjects);
    });

    function populateSubjects(subjects) {

      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area / Subject</option>' +
        subjects.map(subject =>
          `<option value="${subject}">${subject}</option>`
        ).join("");

      subjectSelect.disabled = subjects.length === 0;
    }

    document.getElementById("searchButton")
      .addEventListener("click", searchResources);
  };

  // SEARCH RESOURCES
  function searchResources() {

    const grade = document.getElementById("gradeSelect").value;
    const subject = document.getElementById("subjectSelect").value;
    const term = document.getElementById("termSelect").value;
    const pathway = document.getElementById("pathwaySelect").value;

    const results = document.getElementById("results");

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
      : "<p>No resources uploaded yet. Check back soon!</p>";
  }

});
