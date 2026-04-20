import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/login", { email, password });

      localStorage.setItem("token", res.data.token);

      toast.success("Login successful");

      navigate("/dashboard");

    } catch (err) {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>

      <input onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
      <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;