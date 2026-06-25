import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("#ffffff");

  return (
    <div
      className="container"
      style={{ backgroundColor: color }}
    >
      <h1>Color Picker App</h1>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <h2>{color}</h2>
    </div>
  );
}

export default App;