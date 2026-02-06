import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // 🌙 Theme state
  const [theme, setTheme] = useState("light");

  // 🎫 Tickets state (UNLIMITED)
  const [tickets, setTickets] = useState([]);

  // Load tickets + theme
  useEffect(() => {
    const savedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    const savedTheme = localStorage.getItem("theme") || "light";

    // Ensure required fields
    const normalizedTickets = savedTickets.map(t => ({
      ...t,
      status: t.status || "Pending",
      createdAt: t.createdAt || Date.now(),
    }));

    setTickets(normalizedTickets);
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  // 🌙 Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem("theme", newTheme);
  };

  // ✅ AUTOMATIC, SITUATION-BASED RESOLUTION LOGIC
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();

      const updatedTickets = tickets.map(ticket => {
        const title = ticket.title.toLowerCase();

        const isSimpleIssue =
          title.includes("login") ||
          title.includes("password") ||
          title.includes("theme") ||
          title.includes("slow");

        if (
          ticket.status === "Pending" &&
          isSimpleIssue &&
          now - ticket.createdAt > 10000 // ⏱ 10 seconds
        ) {
          return { ...ticket, status: "Resolved" };
        }

        return ticket;
      });

      setTickets(updatedTickets);
      localStorage.setItem("tickets", JSON.stringify(updatedTickets));
    }, 4000);

    return () => clearInterval(interval);
  }, [tickets]);

  // 🗑️ DELETE TICKET FUNCTION (NEW)
  const deleteTicket = (id) => {
    const updatedTickets = tickets.filter(ticket => ticket.id !== id);
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
  };

  // Ticket counts
  const pending = tickets.filter(t => t.status === "Pending").length;
  const resolved = tickets.filter(t => t.status === "Resolved").length;

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h3>Admin Panel</h3>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/create-ticket")}>Create Ticket</button>
        <button onClick={toggleTheme}>🌙 / ☀️ Mode</button>
        <button onClick={() => navigate("/")}>Logout</button>
      </div>

      {/* MAIN */}
      <div className="main">
        <h2 className="welcome">Welcome 👋</h2>

        <div className="content">
          <div className="stats">
            <div className="stat-card">🎫 Total: {tickets.length}</div>
            <div className="stat-card">⏳ Pending: {pending}</div>
            <div className="stat-card">✅ Resolved: {resolved}</div>
          </div>

          <h3>Recent Tickets</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan="4">No tickets yet</td>
                </tr>
              ) : (
                tickets.map((t, index) => (
                  <tr key={index}>
                    <td>#{index + 101}</td>
                    <td>{t.title}</td>
                    <td>{t.status}</td>
                    <td>
                      <button
                        onClick={() => deleteTicket(t.id)}
                        style={{
                          backgroundColor: "red",
                          color: "white",
                          border: "none",
                          padding: "6px 10px",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}
