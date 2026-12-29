// Search and filter the course cards on courses.html.
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('courseSearch');
  const categoryFilter = document.getElementById('categoryFilter');
  const courseItems = Array.from(document.querySelectorAll('.course-item'));
  const courseCount = document.getElementById('courseCount');
  const searchButton = document.getElementById('searchButton');

  function filterCourses() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    let visibleCount = 0;

    courseItems.forEach(function (course) {
      const matchesSearch = (course.dataset.search + ' ' + course.textContent).toLowerCase().includes(searchTerm);
      const matchesCategory = selectedCategory === 'all' || course.dataset.category === selectedCategory;
      const shouldShow = matchesSearch && matchesCategory;

      course.classList.toggle('d-none', !shouldShow);
      if (shouldShow) visibleCount += 1;
    });

    courseCount.textContent = visibleCount === 0
      ? 'No courses found. Try another search.'
      : `Showing ${visibleCount} course${visibleCount === 1 ? '' : 's'}`;
  }

  searchInput.addEventListener('input', filterCourses);
  categoryFilter.addEventListener('change', filterCourses);
  searchButton.addEventListener('click', filterCourses);
  searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') filterCourses();
  });
});
