import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Organizations from "../pages/Organizations";
import FeatureFlags from "../pages/FeatureFlags";
import FeatureCheck from "../pages/FeatureCheck";
import Signup from "../pages/Signup";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/organizations" element={<Organizations />} />
        <Route path="/feature-flags" element={<FeatureFlags />} />
        <Route path="/feature-check" element={<FeatureCheck />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}