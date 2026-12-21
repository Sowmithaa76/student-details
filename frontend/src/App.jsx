import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/students";

const initialForm = {
  name: "",
  age: "",
  marks: "",
  class: "",
};

function App() {
  const [formData, setFormData] = useState(initialForm);
  const [students, setStudents] = useState([]);
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const loadStudents = async () => {
    try {
      const res = await fetch(API_URL);
      const result = await res.json();
      if (result.success) {
        setStudents(result.data);
      } else {
        setMsg({
          text: result.message || "Could not load students.",
          type: "err",
        });
      }
    } catch {
      setMsg({
        text: "Could not load students. Make sure the Express backend is running on port 5000.",
        type: "err",
      });
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ text: "", type: "" });

    try {
      const payload = {
        name: formData.name.trim(),
        age: Number(formData.age),
        marks: Number(formData.marks),
        class: formData.class.trim(),
      };

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setMsg({
          text: result.message || "Failed to save student.",
          type: "err",
        });
        return;
      }

      setMsg({
        text: "201 Created: Student saved successfully!",
        type: "ok",
      });
      setFormData(initialForm);
      await loadStudents();
    } catch {
      setMsg({
        text: "Server is not reachable. Start the backend server first.",
        type: "err",
      });
    } finally {
      setLoading(false);
    }
  };

  const avatarLetter = formData.name.trim().charAt(0).toUpperCase() || "?";

  return (
    <main>
      <div className="wrap">
        <h1>Student Registration</h1>
        <p className="sub">Type the details and watch the ID card fill in.</p>
      </div>

      <section className="wrap main">
        <div className="card" aria-label="Live Student ID Card Preview">
          <div id="avatar">{avatarLetter}</div>
          <div id="pname">{formData.name || "Student name"}</div>
          <p id="pinfo">
            Class: {formData.class || "-"} | Age: {formData.age || "-"} | Marks:{" "}
            {formData.marks || "-"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Student name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />
          </label>

          <label>
            Age
            <input
              name="age"
              type="number"
              min="5"
              max="100"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
              required
            />
          </label>

          <label>
            Marks (out of 100)
            <input
              name="marks"
              type="number"
              min="0"
              max="100"
              value={formData.marks}
              onChange={handleChange}
              placeholder="Enter marks"
              required
            />
          </label>

          <label>
            Class
            <input
              name="class"
              value={formData.class}
              onChange={handleChange}
              placeholder="Enter class"
              required
            />
          </label>

          {msg.text && (
            <p id="msg" className={msg.type} role="status">
              {msg.text}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save student"}
          </button>
        </form>
      </section>

      <section className="wrap">
        <h2>Saved students ({students.length})</h2>
        <div className="table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Marks</th>
                <th>Class</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty">
                    No students saved yet.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.age}</td>
                    <td>{s.marks}</td>
                    <td>{s.class}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default App;
