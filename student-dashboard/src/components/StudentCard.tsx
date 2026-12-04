import type { Student } from "../types/student";

type StudentCardProps = Omit<Student, "courses">;

function StudentCard({ name, id, avatar, gpa, major }: StudentCardProps) {
  return (
    <div className="student-card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>
      <p>GPA: {gpa}</p>
    </div>
  );
}

export default StudentCard;