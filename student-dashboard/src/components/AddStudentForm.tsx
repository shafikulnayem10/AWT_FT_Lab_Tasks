import { useContext, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { StudentContext } from "../context/StudentContext";
import type { Student } from "../types/student";

interface FormValues {
  name: string;
  id: string;
  major: string;
  gpa: string;
  courses: string;
}

type FormErrors = {
  name?: string;
  id?: string;
  major?: string;
  gpa?: string;
};

const emptyForm: FormValues = {
  name: "",
  id: "",
  major: "",
  gpa: "",
  courses: "",
};

function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  
  useEffect(() => {
    if (successMessage === "") {
      return;
    }

    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function validate(): FormErrors {
    const newErrors: FormErrors = {};

    if (values.name.trim() === "") {
      newErrors.name = "Full name is required.";
    }

    const id = values.id.trim();
    if (id === "") {
      newErrors.id = "Student ID is required.";
    } else if (!/^\d+$/.test(id)) {
      newErrors.id = "Student ID must contain only numbers.";
    } else if (students.some((s) => s.id === id)) {
      newErrors.id = "This Student ID already exists.";
    }

    if (values.major.trim() === "") {
      newErrors.major = "Major is required.";
    }

    const gpa = Number(values.gpa);
    if (values.gpa.trim() === "") {
      newErrors.gpa = "GPA is required.";
    } else if (isNaN(gpa) || gpa < 0 || gpa > 4) {
      newErrors.gpa = "GPA must be a number between 0 and 4.0.";
    }

    return newErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    
    const courseList = values.courses
      .split(",")
      .map((course) => course.trim())
      .filter((course) => course !== "");

    const newStudent: Student = {
      id: values.id.trim(),
      name: values.name.trim(),
      avatar: "../../public/images/Default_avatar_PIC.jpg",
      gpa: Number(values.gpa),
      major: values.major.trim(),
      courses: Array.from(new Set(courseList)),
    };

    addStudent(newStudent);
    setValues(emptyForm);
    setErrors({});
    setSuccessMessage(`${newStudent.name} was added successfully!`);
  }

  return (
    <>
      {successMessage !== "" && (
        <div className="notification">
          <FaCheckCircle />
          <span>{successMessage}</span>
        </div>
      )}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <h2>Add New Student</h2>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              placeholder="e.g. Sadia Islam"
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="id">Student ID</label>
            <input
              id="id"
              name="id"
              type="text"
              value={values.id}
              onChange={handleChange}
              placeholder="e.g. 2350005"
            />
            {errors.id && <p className="error-text">{errors.id}</p>}
          </div>

          <div className="field">
            <label htmlFor="major">Major</label>
            <input
              id="major"
              name="major"
              type="text"
              value={values.major}
              onChange={handleChange}
              placeholder="e.g. CSE"
            />
            {errors.major && <p className="error-text">{errors.major}</p>}
          </div>

          <div className="field">
            <label htmlFor="gpa">GPA</label>
            <input
              id="gpa"
              name="gpa"
              type="text"
              value={values.gpa}
              onChange={handleChange}
              placeholder="0 - 4.0"
            />
            {errors.gpa && <p className="error-text">{errors.gpa}</p>}
          </div>

          <div className="field field-wide">
            <label htmlFor="courses">Courses (comma-separated)</label>
            <input
              id="courses"
              name="courses"
              type="text"
              value={values.courses}
              onChange={handleChange}
              placeholder="e.g. Web Tech, Database"
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">
          Add Student
        </button>
      </form>
    </>
  );
}

export default AddStudentForm;