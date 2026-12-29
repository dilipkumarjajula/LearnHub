// LearnHub demo interactions: course filters, enrollment and registration validation.
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('courseSearch');
  const categorySelect = document.getElementById('categoryFilter');
  const searchButton = document.getElementById('searchButton');
  const courseItems = Array.from(document.querySelectorAll('.course-item'));
  const courseCount = document.getElementById('courseCount');

  function filterCourses() {
    const term = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    let visible = 0;

    courseItems.forEach(function (item) {
      const matchesText = (item.dataset.search + ' ' + item.textContent).toLowerCase().includes(term);
      const matchesCategory = category === 'all' || item.dataset.category === category;
      const show = matchesText && matchesCategory;
      item.classList.toggle('d-none', !show);
      if (show) visible += 1;
    });

    courseCount.textContent = visible === 0 ? 'No courses found. Try another search.' : `Showing ${visible} course${visible === 1 ? '' : 's'}`;
  }

  searchButton.addEventListener('click', filterCourses);
  searchInput.addEventListener('input', filterCourses);
  categorySelect.addEventListener('change', filterCourses);
  searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') filterCourses();
  });

  // Category tiles set the matching filter and take the learner to the course list.
  document.querySelectorAll('[data-category-choice]').forEach(function (button) {
    button.addEventListener('click', function () {
      categorySelect.value = button.dataset.categoryChoice;
      filterCourses();
      document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // An enrollment click selects the related course in the registration form.
  document.querySelectorAll('.enroll-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      document.getElementById('courseSelect').value = button.dataset.course;
      document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('fullName').focus({ preventScroll: true });
    });
  });

  const form = document.getElementById('registrationForm');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');

  function checkPasswordMatch() {
    const matches = confirmPassword.value === password.value && confirmPassword.value !== '';
    confirmPassword.setCustomValidity(matches ? '' : 'Passwords must match.');
  }

  password.addEventListener('input', checkPasswordMatch);
  confirmPassword.addEventListener('input', checkPasswordMatch);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    checkPasswordMatch();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const learnerName = document.getElementById('fullName').value.trim().split(/\s+/)[0];
    const chosenCourse = document.getElementById('courseSelect').value;
    document.getElementById('successMessage').textContent = `Welcome, ${learnerName}! Your interest in ${chosenCourse} has been saved.`;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('successModal')).show();
    form.reset();
    form.classList.remove('was-validated');
  });
});
