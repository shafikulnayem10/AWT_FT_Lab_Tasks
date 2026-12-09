import CourseTag from "./CourseTag";
import type { Student } from "../types/student";
import StatBadge from "./StatBadge";

const tagColors = ["#2563eb", "#059669", "#d97706", "#7c3aed"];

function StudentCard({ name, id, avatar, gpa, major, courses }: Student) {
  return (
    <div className="student-card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>
      <StatBadge label="GPA" value={gpa.toFixed(2)} />

      <div className="course-list">
        {courses.map((course, index) => (
          <CourseTag
            key={course}
            courseName={course}
            color={tagColors[index % tagColors.length]}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentCard;