const courseList = document.getElementById('courseList');
const courseTemplate = document.getElementById('courseTemplate');
const detailsBox = document.getElementById('detailsBox');
const statusText = document.getElementById('statusText');
const searchInput = document.getElementById('searchInput');
const levelFilter = document.getElementById('levelFilter');
const categoryFilter = document.getElementById('categoryFilter');
const sortSelect = document.getElementById('sortSelect');
const reloadBtn = document.getElementById('reloadBtn');
const totalCourses = document.getElementById('totalCourses');
const totalStudents = document.getElementById('totalStudents');
const averageRating = document.getElementById('averageRating');
const favoriteCount = document.getElementById('favoriteCount');

let courses = [];
let selectedCourseId = null;
let favoriteIds = readFavorites();

function loadCoursesWithAjax() {
  setLoadingState();

  const xhr = new XMLHttpRequest();
  xhr.open('GET', 'courses.json', true);

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      courses = JSON.parse(xhr.responseText);
      selectedCourseId = courses[0]?.id || null;
      buildCategoryOptions();
      updateScreen();
      return;
    }

    showError('AJAX request failed. Status code: ' + xhr.status);
  };

  xhr.onerror = function () {
    showError('Network error. Start a local server and try again.');
  };

  xhr.send();
}

function setLoadingState() {
  statusText.textContent = 'Loading courses from JSON...';
  courseList.innerHTML = '<p class="message-card">Please wait while AJAX gets the data.</p>';
  detailsBox.innerHTML = '<p>Loading selected course...</p>';
}

function showError(message) {
  statusText.textContent = message;
  courseList.innerHTML = '<p class="message-card error">Unable to load courses.json.</p>';
  detailsBox.innerHTML = '<p>Course details are unavailable.</p>';
}

function buildCategoryOptions() {
  const categories = [...new Set(courses.map((course) => course.category))].sort();

  categoryFilter.innerHTML = '<option value="all">All categories</option>';
  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function updateScreen() {
  const visibleCourses = getVisibleCourses();

  renderStats(visibleCourses);
  renderCourses(visibleCourses);
  renderDetails();
}

function getVisibleCourses() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedLevel = levelFilter.value;
  const selectedCategory = categoryFilter.value;

  const filteredCourses = courses.filter((course) => {
    const searchableText = [
      course.title,
      course.teacher,
      course.category,
      course.level,
      course.skills.join(' ')
    ].join(' ').toLowerCase();

    const matchesSearch = searchableText.includes(searchText);
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;

    return matchesSearch && matchesLevel && matchesCategory;
  });

  return sortCourses(filteredCourses);
}

function sortCourses(courseItems) {
  const sortedCourses = [...courseItems];

  if (sortSelect.value === 'rating') {
    sortedCourses.sort((a, b) => b.rating - a.rating);
  } else if (sortSelect.value === 'title') {
    sortedCourses.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortSelect.value === 'duration') {
    sortedCourses.sort((a, b) => a.durationWeeks - b.durationWeeks);
  } else {
    sortedCourses.sort((a, b) => b.students - a.students);
  }

  return sortedCourses;
}

function renderStats(visibleCourses) {
  const studentCount = visibleCourses.reduce((sum, course) => sum + course.students, 0);
  const ratingAverage = visibleCourses.length
    ? visibleCourses.reduce((sum, course) => sum + course.rating, 0) / visibleCourses.length
    : 0;

  totalCourses.textContent = visibleCourses.length;
  totalStudents.textContent = studentCount;
  averageRating.textContent = ratingAverage.toFixed(1);
  favoriteCount.textContent = favoriteIds.length;
  statusText.textContent = `Showing ${visibleCourses.length} of ${courses.length} courses`;
}

function renderCourses(visibleCourses) {
  courseList.innerHTML = '';

  if (visibleCourses.length === 0) {
    courseList.innerHTML = '<p class="message-card">No courses match your filters.</p>';
    return;
  }

  visibleCourses.forEach((course) => {
    const card = courseTemplate.content.cloneNode(true);
    const article = card.querySelector('.course-card');
    const favoriteButton = card.querySelector('.favorite-btn');

    article.dataset.courseId = course.id;
    article.classList.toggle('is-selected', course.id === selectedCourseId);
    card.querySelector('.level-pill').textContent = course.level;
    card.querySelector('h3').textContent = course.title;
    card.querySelector('.teacher').textContent = course.teacher;
    card.querySelector('.description').textContent = course.description;
    card.querySelector('.duration').textContent = `${course.durationWeeks} weeks`;
    card.querySelector('.students').textContent = `${course.students} students`;
    card.querySelector('.rating').textContent = `${course.rating} rating`;

    favoriteButton.textContent = favoriteIds.includes(course.id) ? '★' : '☆';
    favoriteButton.classList.toggle('is-favorite', favoriteIds.includes(course.id));
    favoriteButton.addEventListener('click', () => toggleFavorite(course.id));

    card.querySelector('.details-btn').addEventListener('click', () => selectCourse(course.id));
    article.addEventListener('click', (event) => {
      if (!event.target.closest('button')) {
        selectCourse(course.id);
      }
    });

    courseList.appendChild(card);
  });
}

function renderDetails() {
  const course = courses.find((item) => item.id === selectedCourseId);

  if (!course) {
    detailsBox.innerHTML = '<p>Select a course to view full details.</p>';
    return;
  }

  const skillTags = course.skills.map((skill) => `<span>${skill}</span>`).join('');
  const favoriteText = favoriteIds.includes(course.id) ? 'Saved as favorite' : 'Not in favorites';

  detailsBox.innerHTML = `
    <h3>${course.title}</h3>
    <p class="muted">${course.category} • ${course.level}</p>
    <dl>
      <div><dt>Teacher</dt><dd>${course.teacher}</dd></div>
      <div><dt>Duration</dt><dd>${course.durationWeeks} weeks</dd></div>
      <div><dt>Students</dt><dd>${course.students}</dd></div>
      <div><dt>Rating</dt><dd>${course.rating}</dd></div>
      <div><dt>Price</dt><dd>₹${course.price}</dd></div>
      <div><dt>Status</dt><dd>${favoriteText}</dd></div>
    </dl>
    <p>${course.description}</p>
    <div class="skill-list">${skillTags}</div>
  `;
}

function selectCourse(courseId) {
  selectedCourseId = courseId;
  updateScreen();
}

function toggleFavorite(courseId) {
  if (favoriteIds.includes(courseId)) {
    favoriteIds = favoriteIds.filter((id) => id !== courseId);
  } else {
    favoriteIds.push(courseId);
  }

  localStorage.setItem('courseHubFavorites', JSON.stringify(favoriteIds));
  updateScreen();
}

function readFavorites() {
  const savedFavorites = localStorage.getItem('courseHubFavorites');
  return savedFavorites ? JSON.parse(savedFavorites) : [];
}

searchInput.addEventListener('input', updateScreen);
levelFilter.addEventListener('change', updateScreen);
categoryFilter.addEventListener('change', updateScreen);
sortSelect.addEventListener('change', updateScreen);
reloadBtn.addEventListener('click', loadCoursesWithAjax);

loadCoursesWithAjax();
