
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const resourceArea = document.getElementById("resourceArea");

  if (!resourceArea) {
    console.log("Resource area not found on this page.");
    return;
  }

  // =====================================
  // RESOURCE DATABASE
  // =====================================

  const resources = [

    // =====================================
    // SCHEMES OF WORK
    // =====================================

    {
      type: "Schemes of Work",
      grade: "Grade 1",
      subject: "English",
      year: "2027",
      title: "Grade 1 English Scheme of Work",
      link: "https://docs.google.com/document/d/1-efhJ353KvCaGcPl4dE__12ABMnDTmIY/edit"
    },
    {
      type: "Schemes of Work",
      grade: "Grade 3",
      subject: "Creative Activities",
      year: "2027",
      title: "Grade 3 Creative Activities Scheme of Work",
      link: "https://docs.google.com/document/d/19wmdjVTK9f62KKX5B183mGxchRBx7gu7/edit"
    },
    {
      type: "Schemes of Work",
      grade: "Grade 5",
      subject: "Creative Arts",
      year: "2027",
      title: "Grade 5 Creative Arts Scheme of Work",
      link: "https://docs.google.com/document/d/1IMkOfDx9HSNX7STgS92WtzUPyZbjAPTa/edit"
    },
    {
      type: "Schemes of Work",
      grade: "Grade 6",
      subject: "Social Studies",
      year: "2027",
      title: "Grade 6 Social Studies Scheme of Work",
      link: "https://drive.google.com/file/d/1ZzzCHwMN8xtaLvDMreqYVn2zioZAp19q/view"
    },
    {
      type: "Schemes of Work",
      grade: "Grade 8",
      subject: "All Learning Areas",
      year: "2027",
      title: "Grade 8 Scheme of Work",
      link: "https://drive.google.com/open?id=1CnV1I7FaDUXwKHK3G8zb4we1bCLaWAaI"
    },

    // =====================================
    // LESSON PLANS
    // =====================================

    {
      type: "Lesson Plans",
      grade: "Grade 1",
      subject: "All Learning Areas",
      year: "2027",
      title: "Grade 1 Lesson Plan",
      link: "https://docs.google.com/document/d/1PTKim2jXYyjJmyB_opTJqF8ycOdec_N5/edit"
    },
    {
      type: "Lesson Plans",
      grade: "Grade 4",
      subject: "All Learning Areas",
      year: "2027",
      title: "Grade 4 Lesson Plan",
      link: "https://docs.google.com/document/d/1mAKpw2Yhjor3YuTn2VuScb-d8WUQeAbg/edit"
    },

    // GRADE 1 TO GRADE 7 COLLECTION

    ...[
      "Grade 1",
      "Grade 2",
      "Grade 3",
      "Grade 4",
      "Grade 5",
      "Grade 6",
      "Grade 7"
    ].map(grade => ({
      type: "Lesson Plans",
      grade: grade,
      subject: "All Learning Areas",
      year: "2027",
      title: `${grade} Lesson Plans Collection`,
      link: "https://docs.google.com/document/d/1PgsWJTKND4O1erzw9PayVJuIJN_DbGTN/edit"
    })),

    // =====================================
    // EXAMINATIONS
    // =====================================

    {
      type: "Exams",
      grade: "PP2",
      subject: "All Learning Areas",
      year: "2027",
      title: "PP2 Examination Papers",
      link: "https://docs.google.com/document/d/1PgsWJTKND4O1erzw9PayVJuIJN_DbGTN/edit"
    }

  ];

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
      "English",
      "Kiswahili",
      "Indigenous Languages",
      "Mathematics",
      "Environmental Activities",
      "Creative Activities",
      "Religious Education"
    ],

    "Grade 2": [
      "English",
      "Kiswahili",
      "Indigenous Languages",
      "Mathematics",
      "Environmental Activities",
      "Creative Activities",
      "Religious Education"
    ],

    "Grade 3": [
      "English",
      "Kiswahili",
      "Indigenous Languages",
      "Mathematics",
      "Environmental Activities",
      "Creative Activities",
      "Religious Education"
    ],

    "Grade 4": [
      "English",
      "Kiswahili",
      "Mathematics",
      "Science and Technology",
      "Agriculture",
      "Social Studies",
      "Creative Arts",
      "Religious Education",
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
      "Religious Education",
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
      "Religious Education",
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
      "Religious Education",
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
      "Religious Education",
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
      "Religious Education",
      "Indigenous Languages",
      "Foreign Languages"
    ]

  };

  // =====================================
  // GRADE 10 PATHWAYS
  // =====================================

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

  // =====================================
  // GRADES
  // =====================================

  const grades = [
    "PP1",
    "PP2",
    "Grade 1",
    "Grade 2",
    "Grade 3",
    "Grade 4",
    "Grade 5",
    "Grade 6",
    "Grade 7",
    "Grade 8",
    "Grade 9",
    "Grade 10"
  ];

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
            ${grades.map(grade =>
              `<option value="${grade}">${grade}</option>`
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
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Term 3">Term 3</option>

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

    const searchButton =
      document.getElementById("searchButton");

    // POPULATE LEARNING AREAS

    function populateSubjects(subjects) {

      subjectSelect.innerHTML =
        '<option value="">Choose Learning Area</option>' +
        subjects.map(subject =>
          `<option value="${subject}">${subject}</option>`
        ).join("");

      subjectSelect.disabled = subjects.length === 0;

    }

    // WHEN GRADE CHANGES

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

    // WHEN GRADE 10 PATHWAY CHANGES

    pathwaySelect.addEventListener("change", () => {

      populateSubjects(
        grade10Subjects[pathwaySelect.value] || []
      );

    });

    // SEARCH BUTTON

    searchButton.addEventListener("click", searchResources);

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

    // FILTER RESOURCES

    const matches = resources.filter(resource =>

      resource.type === window.currentResourceType &&

      resource.grade === grade &&

      (
        resource.subject === subject ||
        resource.subject === "All Learning Areas"
      ) &&

      (
        resource.type === "Schemes of Work" ||
        !resource.term ||
        resource.term === term
      ) &&

      (
        grade !== "Grade 10" ||
        !resource.pathway ||
        resource.pathway === pathway
      )

    );

    // DISPLAY RESULTS

    if (matches.length > 0) {

      results.innerHTML = matches.map(resource => `

        <div class="resource-card">

          <h3>${resource.title}</h3>

          <p>
            ${resource.grade} |
            ${resource.subject} |
            ${term}
          </p>

          <p>${resource.year || ""}</p>

          <a
            href="${resource.link}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resource
          </a>

        </div>

      `).join("");

    } else {

      results.innerHTML = `
        <p>
          No resources uploaded yet.
          Check back soon!
        </p>
      `;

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

    showResources(pageTypes[page]);

  }

  console.log("Mwalimu Resource Hub loaded successfully.");

});
