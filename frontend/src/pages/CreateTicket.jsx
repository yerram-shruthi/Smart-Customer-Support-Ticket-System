import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateTicket() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = () => {
    setError("");
    setSuccess("");

    // ✅ Validation
    if (!title || !description) {
      setError("Please fill all fields");
      return;
    }

    // ✅ Get existing tickets
    const existingTickets =
      JSON.parse(localStorage.getItem("tickets")) || [];

    // ✅ Create new ticket (IMPORTANT FIELDS)
    const newTicket = {
      id: Date.now(),
      title,
      description,
      status: "Pending",
      createdAt: Date.now(), // 🔥 REQUIRED for auto resolve logic
    };

    // ✅ Save ticket
    existingTickets.push(newTicket);
    localStorage.setItem("tickets", JSON.stringify(existingTickets));

    setSuccess("Ticket created successfully ✅");

    // Clear form
    setTitle("");
    setDescription("");

    // Redirect to dashboard
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Ticket</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <input
          type="text"
          placeholder="Ticket Title (e.g., Login not working)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Describe the issue you are facing"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            marginTop: "10px",
          }}
        ></textarea>

        <button className="animated-btn" onClick={handleSubmit}>
          Submit Ticket
        </button>
      </div>
    </div>
  );
}
