import { NavBar } from "./components/Navbar.jsx";
import { SideBar } from "./components/SideBar.jsx";
import { PracticeBox } from "./components/PraticeBox.jsx";
import { useState, useEffect } from "react";

function App() {
  const [selectedTopic, setSelectedTopic] = useState(
    () => localStorage.getItem("selectedTopic") || "",
  );
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("theme" || "light"),
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("selectedTopic", selectedTopic);
  }, [selectedTopic]);

  return (
    <div className="container-fluid">
      <div>
        <NavBar setTheme={setTheme} />
      </div>
      <div className="row">
        <div className="col-md-3">
          <SideBar setSelectedTopic={setSelectedTopic} />
        </div>
        <div className="col-md-9">
          <PracticeBox selectedTopic={selectedTopic} />
        </div>
      </div>
    </div>
  );
}

export default App;
