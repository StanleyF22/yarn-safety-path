import {
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Feelings from "./pages/Feelings";
import WarningSigns from "./pages/WarningSigns";
import CalmMe from "./pages/CalmMe";
import SafePeople from "./pages/SafePeople";
import SafetyPlaces from "./pages/SafetyPlaces";
import EmergencyHelp from "./pages/EmergencyHelp";
import MyPlan from "./pages/MyPlan";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/feelings"
        element={<Feelings />}
      />

      <Route
        path="/warning-signs"
        element={<WarningSigns />}
      />

      <Route
        path="/calm-me"
        element={<CalmMe />}
      />

      <Route
        path="/safe-people"
        element={<SafePeople />}
      />

      <Route
        path="/safe-places"
        element={<SafetyPlaces />}
      />

      <Route
        path="/emergency-help"
        element={<EmergencyHelp />}
      />

      <Route
        path="/my-plan"
        element={<MyPlan />}
      />
    </Routes>
  );
}
