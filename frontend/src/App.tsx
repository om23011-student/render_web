import { useEffect, useState } from "react";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("https://tu-backend.onrender.com/")  // cambia a la URL de tu backend
      .then(res => res.json())
      .then(data => setMsg(data.message));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{msg || "Hola soy Gen Ada"}</h1>
    </div>
  );
}

export default App;
