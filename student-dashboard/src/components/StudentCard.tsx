import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import type { Student } from "../types/student";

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

StudentCard.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default StudentCard;