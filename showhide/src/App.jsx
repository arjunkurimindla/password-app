import { useState } from "react";
import "./App.css";
const App =() => {

  const [showpass,setshowpass]=useState(true);

  

  return(
    <div>
      <input type = {showpass ? "password" : "text"} placeholder="Enter Password"></input>
      <button onClick={()=> setshowpass(!showpass)}>{
          showpass ? "Show" : "Hide"
        }
    </button>
    </div>

  )
};
export default App;