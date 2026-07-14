const courseList = document.getElementById('courseList');
const statusText = document.getElementById('statusText');
const searchInput = document.getElementById('searchInput');
const levelFilter = document.getElementById('levelFilter');
const reloadBtn = document.getElementById('reloadBtn');

let allCourses = [];

async function loadCourses() {
  statusText.textContent = 'Loading courses from courses.json...';
  courseList.innerHTML = '';

  try {
    const response = await fetch('courses.json');

    if (!response.ok) {
      throw new Error('HTTP error: ' + response.status);
    }

    allCourses = await response.json();
    renderCourses();
  } catch (error) {
    statusText.textContent = 'Could not load JSON file: ' + error.message;
    courseList.innerHTML = '<p class="course-card">Run this project using a local server, then try again.</p>';
  }
}

function renderCourses() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedLevel = levelFilter.value;

  const visibleCourses = allCourses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchText) ||
      course.teacher.toLowerCase().includes(searchText);

    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;

    return matchesSearch && matchesLevel;
  });

  statusText.textContent = 'Showing ' + visibleCourses.length + ' of ' + allCourses.length + ' courses.';

  if (visibleCourses.length === 0) {
    courseList.innerHTML = '<p class="course-card">No courses match your search.</p>';
    return;
  }

  courseList.innerHTML = visibleCourses.map((course, index) => {
    return `
      <article class="course-card" style="animation-delay: ${index * 0.08}s">
        <h3>${course.title}</h3>
        <p><strong>Teacher:</strong> ${course.teacher}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p>${course.description}</p>
        <div class="badge-row">
          <span class="badge">${course.level}</span>
          <span class="badge">${course.students} students</span>
          <span class="badge">Rating ${course.rating}</span>
        </div>
      </article>
    `;
  }).join('');
}

reloadBtn.addEventListener('click', loadCourses);
searchInput.addEventListener('input', renderCourses);
levelFilter.addEventListener('change', renderCourses);

loadCourses();
