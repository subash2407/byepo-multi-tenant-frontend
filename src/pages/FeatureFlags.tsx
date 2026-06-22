import { useEffect, useState } from "react";
import { apiService } from "../services/apiServices";

interface FeatureFlag {
  id: number;
  feature_key: string;
  is_enabled: boolean;
}

export default function FeatureFlags() {
  const [featureKey, setFeatureKey] = useState("");
  const [isEnabled, setIsEnabled] = useState(true);
  const [features, setFeatures] = useState<FeatureFlag[]>([]);

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
        const organizationId = localStorage.getItem("organization_id");


        const response = await apiService.get("/feature-flags", {
          organization_id: organizationId,
        });
        setFeatures(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createFeature = async () => {
    try {
      await apiService.post("/feature-flags", {
        organization_id: Number(localStorage.getItem("organization_id")),
        feature_key: featureKey,
        is_enabled: isEnabled,
      });

      setFeatureKey("");
      setIsEnabled(true);

      fetchFeatures();
    } catch (error) {
      console.log(error);
    }
  };
    
    const organizationId = localStorage.getItem("organization_id");
    const toggleFeature = async (
        id: number,
        status: boolean
    ) => {
        await apiService.put(
            `/feature-flags?id=${id}&organization_id=${organizationId}`,
            {
                is_enabled: status,
            }
        );

        fetchFeatures();
    };

    const deleteFeature = async (
      id: number
    ) => {
        await apiService.delete(
           `/feature-flags?id=${id}&organization_id=${organizationId}`
        );

        fetchFeatures();
    };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Feature Flag Management</h2>

      <div>
        <input
          type="text"
          placeholder="Feature Key"
          value={featureKey}
          onChange={(e) => setFeatureKey(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>
          <input
            type="checkbox"
            checked={isEnabled}
            onChange={(e) => setIsEnabled(e.target.checked)}
          />
          Enabled
        </label>
      </div>

      <br />

      <button onClick={createFeature}>
        Create Feature
      </button>

      <hr />

      <h3>Feature List</h3>

      {features.map((feature) => (
        <div
          key={feature.id}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
            padding: "10px",
          }}
        >
          <p>
            <strong>{feature.feature_key}</strong>
          </p>

          <p>
            Status:{" "}
            {feature.is_enabled
              ? "Enabled"
              : "Disabled"}
          </p>
           <button
                onClick={() =>
                    toggleFeature(
                        feature.id,
                        !feature.is_enabled
                    )
                }
                style={{ marginRight: "10px",backgroundColor: feature.is_enabled ? "red" : "green", color: "#fff" }}
                >
                {feature.is_enabled ? "Disable" : "Enable"}
            </button>
            <button
                onClick={() =>
                    deleteFeature(feature.id)
                }
                style={{ marginRight: "10px",backgroundColor: "red", color: "#fff" }}
                >
                Delete
            </button>
        </div>
      ))}
    </div>
  );
}