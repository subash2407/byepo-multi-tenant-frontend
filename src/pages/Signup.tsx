import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiServices";

interface Organization {
  id: number;
  name: string;
}

export default function Signup() {
  const navigate = useNavigate();

  const [organizations, setOrganizations] = useState<Organization[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    organization_id: "",
    role: "",
  });

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const fetchOrganizations = async () => {
    try {
      const response = await apiService.get("/organization/get-all-organizations");
      setOrganizations(response.data || response);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {
    try {
      await apiService.post("/auth/signup", {
        ...formData,
        organization_id: Number(formData.organization_id),
      });

      alert("Signup Successful");

      navigate("/");
    } catch (error: any) {
      alert(
        error?.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "50px auto",
      }}
    >
      <h2>Organization Admin Signup</h2>

      <div>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>

      <div>
        <label>Organization</label>

        <select
          name="organization_id"
          value={formData.organization_id}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        >
          <option value="">
            Select Organization
          </option>

          {organizations.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Role</label>

        <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
        >
            <option value="">Select Role</option>
            <option value="ORG_ADMIN">
            Organization Admin
            </option>
            <option value="END_USER">
            End User
            </option>
        </select>
      </div>

      <button onClick={handleSignup}>
        Signup
      </button>
    </div>
  );
}