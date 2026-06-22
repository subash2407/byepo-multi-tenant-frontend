import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiServices";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await apiService.post("/auth/login", {
                email,
                password,
            });

            const token = response?.data?.access_token;

            localStorage.setItem("token", token);
            if (response.data.organization_id) {
                localStorage.setItem(
                    "organization_id",
                    response.data.organization_id.toString()
                );
                localStorage.setItem("role", response.data.role);
            }
            const payload = JSON.parse(
              atob(token.split(".")[1])
            );

            if (payload.role === "SUPER_ADMIN") {
              navigate("/organizations");
            } else if (payload.role === "ORG_ADMIN") {
              navigate("/feature-flags");
            } else {
              navigate("/feature-check");
            }
        } catch (error) {
            alert("Invalid Credentials");
        }
    };

  return (
    <div style={{ width: "400px", margin: "100px auto" }}>
      <h2>Login</h2>

      <div>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>
   
    <button onClick={handleLogin}>
    Login
    </button>
    <p>
        Don't have an account?{" "}
        <Link to="/signup">
            Signup
        </Link>
    </p>
    </div>
    
  );
}