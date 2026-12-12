import { useContext } from "react";
import PropTypes from "prop-types";
import { FaStar, FaRegStar, FaTrash } from "react-icons/fa";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { StudentContext } from "../context/StudentContext";
import type { Student } from "../types/student";

const colors = ["#2563eb", "#059669", "#d97706", "#7c3aed"];

function StudentCard({ id, name, avatar, gpa, major, courses }: Student) {
  const { favoriteIds, toggleFavorite, removeStudent } =
    useContext(StudentContext);
  const fav = favoriteIds.includes(id);

  return (
    <div className="student-card">
      <button
        className="remove-btn"
        onClick={() => removeStudent(id)}
        title="Remove student"
      >
        <FaTrash />
      </button>

      <button
        className={fav ? "favorite-btn active" : "favorite-btn"}
        onClick={() => toggleFavorite(id)}
        title={fav ? "Remove from favorites" : "Add to favorites"}
      >
        {fav ? <FaStar /> : <FaRegStar />}
      </button>

      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>
      <StatBadge label="GPA" value={gpa.toFixed(2)} />

      <div className="course-list">
        {courses.map((course, i) => (
          <CourseTag
            key={course}
            courseName={course}
            color={colors[i % colors.length]}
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