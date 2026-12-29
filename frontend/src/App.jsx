
import { useEffect, useState } from "react";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

import "./App.css";

function App() {
    const [students, setStudents] = useState([]);

    const [student, setStudent] = useState({
        studentId: "",
        name: "",
        email: "",
        course: "",
        age: "",
        city: ""
    });

    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    // Load all students
    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            console.error("Error loading students:", error);
            setMessage("Unable to load students");
        }
    };

    // Load students when the page opens
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const data = await getStudents();
                setStudents(data);
            } catch (error) {
                console.error("Error loading students:", error);
                setMessage("Unable to load students");
            }
        };

        fetchStudents();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setStudent((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Clear form
    const clearForm = () => {
        setStudent({
            studentId: "",
            name: "",
            email: "",
            course: "",
            age: "",
            city: ""
        });

        setEditId(null);
    };

    // Add or update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = {
                ...student,
                age: Number(student.age)
            };

            if (editId) {
                await updateStudent(editId, studentData);
                setMessage("Student updated successfully!");
            } else {
                await addStudent(studentData);
                setMessage("Student added successfully!");
            }

            clearForm();
            await loadStudents();

        } catch (error) {
            console.error("Error saving student:", error);
            setMessage("Unable to save student");
        }
    };

    // Edit student
    const handleEdit = (selectedStudent) => {
        setStudent({
            studentId: selectedStudent.studentId || "",
            name: selectedStudent.name || "",
            email: selectedStudent.email || "",
            course: selectedStudent.course || "",
            age: selectedStudent.age || "",
            city: selectedStudent.city || ""
        });

        setEditId(selectedStudent._id);
        setMessage("");
    };

    // Delete student
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteStudent(id);
            setMessage("Student deleted successfully!");
            await loadStudents();

        } catch (error) {
            console.error("Error deleting student:", error);
            setMessage("Unable to delete student");
        }
    };

    return (
        <div className="container">

            <h1>Student Management System</h1>

            <h2>{editId ? "Update Student" : "Add Student"}</h2>

            {message && (
                <p className="message">{message}</p>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="studentId"
                    placeholder="Student ID"
                    value={student.studentId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={student.course}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={student.age}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={student.city}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>

                <button
                    type="button"
                    className="clear"
                    onClick={clearForm}
                >
                    Clear
                </button>

            </form>

            <h2>Student List</h2>

            <table>
                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length > 0 ? (
                        students.map((item) => (
                            <tr key={item._id}>
                                <td>{item.studentId}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.course}</td>
                                <td>{item.age}</td>
                                <td>{item.city}</td>

                                <td>
                                    <button
                                        type="button"
                                        className="edit"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete"
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7">
                                No students found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    );
}

export default App;
