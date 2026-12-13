import { NavBar } from "./components/Navbar.jsx";
import { SideBar } from "./components/SideBar.jsx";
import { PracticeBox } from "./components/PraticeBox.jsx";
import { useState } from "react";

function App() {
  const [selectedTopic, setSelectedTopic] = useState("");

  return (
    <div className="container-fluid">
      <div>
        <NavBar />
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
