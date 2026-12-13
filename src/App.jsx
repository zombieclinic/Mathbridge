import { NavBar } from "./components/Navbar.jsx"
import { SideBar } from "./components/SideBar.jsx"
import { PracticeBox } from "./components/PraticeBox.jsx"

function App(){
    return(
        <div className= "container-fluid">
          <div><NavBar/></div>
            <div className= "row">
              
                <div className="col-md-3"><SideBar /></div>
                <div className="col-md-9"><PracticeBox/></div>

            </div>
        </div>
    
    )   
};

export default App;