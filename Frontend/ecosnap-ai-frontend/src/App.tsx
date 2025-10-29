import { Routes, Route } from "react-router-dom";
import EcoSnap from "./pages/EcoSnap";

const App = () => {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<EcoSnap />} />
      </Routes>
    </div>
  );
};

export default App;
