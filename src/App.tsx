import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./layout/SiteLayout";
import About from "./pages/About";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Projects from "./pages/Projects";

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="about" element={<About />} />
        <Route path="privacy" element={<Privacy />} />
        {/* gh-pages serves 404.html for unknown paths; send those home. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
