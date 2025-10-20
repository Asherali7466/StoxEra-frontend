import { useEffect, useState } from "react";

function Signup() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const form = document.getElementById("signupForm");
    const handleSubmit = async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch("http://localhost:3002/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        setMessage(data.message || "Signup successful!");
      } catch (err) {
        setMessage("Error signing up. Try again.");
      }
    };

    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Sign Up</h2>
      <form id="signupForm" style={styles.form}>
        <input
          type="text"
          id="name"
          placeholder="Name"
          style={styles.input}
          required
        />
        <input
          type="email"
          id="email"
          placeholder="Email"
          style={styles.input}
          required
        />
        <input
          type="password"
          id="password"
          placeholder="Password"
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>
          Sign Up
        </button>
      </form>
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    fontSize: "28px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
  },
  message: {
    marginTop: "15px",
    fontSize: "14px",
    color: "green",
  },
};

export default Signup;
