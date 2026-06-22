import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiServices";

export default function Organizations() {

    const [organizations, setOrganizations] = useState([]);
    const [name, setName] = useState("");

    const fetchOrganizations = async () => {
        const response = await apiService.get("/organization/get-all-organizations");
        setOrganizations(response?.data || []);
    };

    useEffect(() => {
       fetchOrganizations();
    }, []);

    const createOrganization = async () => {
        await apiService.post("/organization/create-organization", {
            name,
        });

        setName("");
        fetchOrganizations();
    };
   return (
       <div>
            <h2>Organizations</h2>

            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Organization Name"
            />

            <button onClick={createOrganization}>
                Create
            </button>

            <hr />

            {organizations.map((org: any) => (
                <div key={org.id}>
                {org.name}
                </div>
            ))}
        </div>
    );
}   