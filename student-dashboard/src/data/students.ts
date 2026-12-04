import type { Student } from "../types/student";

const students: Student[] = [
  {
    id: "23-50001-1",
    name: "Ayesha Rahman",
    avatar: "https://i.pravatar.cc/100?img=5",
    gpa: 3.85,
    major: "CSE",
    courses: ["Web Tech", "Algorithms"],
  },
  {
    id: "23-50002-1",
    name: "Tanvir Hasan",
    avatar: "https://i.pravatar.cc/400?img=70",
    gpa: 3.62,
    major: "EEE",
    courses: ["Circuits", "Signals"],
  },
  {
    id: "23-50003-1",
    name: "Nusrat Jahan",
    avatar: "https://i.pravatar.cc/100?img=9",
    gpa: 3.91,
    major: "CSE",
    courses: ["Database", "Networks"],
  },
  {
    id: "23-50004-1",
    name: "Rakib Ahmed",
    avatar: "https://i.pravatar.cc/100?img=15",
    gpa: 3.4,
    major: "BBA",
    courses: ["Marketing", "Finance"],
  },
];

export default students;