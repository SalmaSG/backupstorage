function CourseList() {
  const courses = [
    { name: 'React JS', duration: '2 Months', fees: 5000 },
    { name: 'Python Full Stack', duration: '4 Months', fees: 15000 },
    { name: 'Data Analytics', duration: '3 Months', fees: 12000 },
  ];

  return (
    <div>
      <h3>Available Courses</h3>
      {courses.map((course) => (
        <div key={course.name} style={{ marginBottom: '0.75rem' }}>
          <strong>{course.name}</strong>
          <div>Duration: {course.duration}</div>
          <div>Fees: ₹{course.fees}</div>
        </div>
      ))}
    </div>
  );
}

export default CourseList;
