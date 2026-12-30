
// ======================================
// MWALIMU RESOURCE HUB
// Resource Search System
// ======================================

document.addEventListener("DOMContentLoaded", () => {

  const resourceArea = document.getElementById("resourceArea");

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

window.showResources = function(type) {
    window.currentResourceType = type;

    if (!resourceArea) return;

    resourceArea.innerHTML = `
      <h2>${type}</h2>
      <p>Select your grade, subject and term to find resources.</p>

      <select id="gradeSelect">
        <option value="">Select Grade</option>
        ${["PP1","PP2","Grade 1","Grade 2","Grade 3",
        "Grade 4","Grade 5","Grade 6","Grade 7",
        "Grade 8","Grade 9","Grade 10"].map(g =>
          `<option value="${g}">${g}</option>`
        ).join("")}
      </select>

      <select id="subjectSelect">
        <option value="">Select Learning Area / Subject</option>
        <option>Mathematics</option>
        <option>English</option>
        <option>Kiswahili</option>
        <option>Science</option>
        <option>Social Studies</option>
        <option>CRE</option>
      </select>

      <select id="termSelect">
        <option value="">Select Term</option>
        <option>Term 1</option>
        <option>Term 2</option>
        <option>Term 3</option>
      </select>

      <button id="searchButton">Search Resources</button>

      <div id="results"></div>
    `;

    document.getElementById("searchButton")
      .addEventListener("click", searchResources);
  };

  function searchResources() {

    const grade = document.getElementById("gradeSelect").value;
    const subject = document.getElementById("subjectSelect").value;
    const term = document.getElementById("termSelect").value;

    const results = document.getElementById("results");

    if (!grade || !subject || !term) {
      results.innerHTML = "<p>Please select all fields.</p>";
      return;
    }

    const matches = resources.filter(r =>
      r.type === window.currentResourceType &&
      r.grade === grade &&
      r.subject === subject &&
      r.term === term
    );

    results.innerHTML = matches.length
      ? matches.map(r => `
          <div class="resource-card">
            <h3>${r.title}</h3>
            <p>${r.year}</p>
            <a href="${r.link}">Download Resource</a>
          </div>
        `).join("")
      : "<p>No resources uploaded yet. Check back soon!</p>";
  }

});

