SELECT * FROM student_analytics.students;
ALTER TABLE students
ADD Department VARCHAR(50);
SELECT Department,
       AVG(FinalMarks) AS AverageMarks
FROM students
GROUP BY Department;
SELECT StudentID,
       Name,
       FinalMarks
FROM students
ORDER BY FinalMarks DESC
LIMIT 5;

SELECT StudentID,
       Name,
       FinalMarks
FROM students
WHERE FinalMarks <
      (SELECT AVG(FinalMarks)
       FROM students);
       
       SELECT AVG(Attendance) AS AverageAttendance
FROM students;
SELECT StudentID,
       Name,
       Attendance
FROM students
WHERE Attendance < 75;
SELECT StudentID,
       Name,
       Attendance
FROM students
ORDER BY Attendance DESC
LIMIT 1;
ALTER TABLE students
ADD Course VARCHAR(50);