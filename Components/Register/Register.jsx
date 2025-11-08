import { useState } from "react";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/user/register", {
        username,
        email: emailInput,
        password,   
        role,       
      });
      console.log(res.data);
      alert("Registration successful!");
    } catch (err) {
      console.error(err);
      alert("Registration failed.");
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your Username" />
      <input value={emailInput} onChange={e => setEmailInput(e.target.value)} placeholder="Enter your Email" />
      <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your Password" type="password" />
      <label>
        <input type="radio" value="student" checked={role==="student"} onChange={e=>setRole(e.target.value)} /> Student
      </label>
      <label>
        <input type="radio" value="pcs_staff" checked={role==="pcs_staff"} onChange={e=>setRole(e.target.value)} /> PCS Staff
      </label>
      <button type="submit">Register</button>
    </form>
  );
}
