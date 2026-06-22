import { useEffect, useState } from "react";
import { apiService } from "../services/apiServices";

interface Organization {
  id: number;
  name: string;
}

export default function FeatureCheck() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [organizationId, setOrganizationId] = useState(localStorage.getItem("organization_id") || "");
  const [featureKey, setFeatureKey] = useState("");
  const [features, setFeatures] = useState<any[]>([]);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const fetchOrganizations = async () => {
    try {
      const response = await apiService.get("/organization/get-all-organizations");
      setOrganizations(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

    const checkFeature = async () => {
        try {
        const response = await apiService.get(
            "/feature-flags/check",
            {
            organization_id: organizationId,
            feature_key: featureKey,
            }
        );

        setResult(
            response.data.enabled
            ? "Enabled"
            : "Disabled"
        );
        } catch (error) {
        console.error(error);
        setResult("Feature Not Found");
        }
    };

    const fetchFeatures = async (
        organizationId: string
    ) => {
        try {
            const response = await apiService.get(
            "/feature-flags",
            {
                organization_id: organizationId,
            }
            );

            setFeatures(response.data);
        } catch (error) {
            console.log(error);
        }
    };

        useEffect(() => {
            if (organizationId) {
                fetchFeatures(organizationId);
            }
        }, [organizationId]);
  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h2>Feature Check</h2>

      
        <div style={{ marginBottom: "15px" }}>
            <label>Feature</label>

            <select
                value={featureKey}
                onChange={(e) =>
                setFeatureKey(e.target.value)
                }
                style={{
                width: "100%",
                padding: "8px",
                marginTop: "5px",
                }}
            >
                <option value="">
                Select Feature
                </option>

                {features.map((feature) => (
                <option
                    key={feature.id}
                    value={feature.feature_key}
                >
                    {feature.feature_key}
                </option>
                ))}
            </select>
        </div>

      <button
        onClick={checkFeature}
        style={{
          padding: "10px 20px",
        }}
      >
        Check Feature
      </button>

      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ccc",
          }}
        >
          <strong>Result:</strong> {result}
        </div>
      )}
    </div>
  );
}