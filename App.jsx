import React, { useState } from "react";
import Signup from "./Signup"
import Login from "./Login"

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div>
      {isLogin ? <Login /> : <Signup />}
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button
          onClick={() => setIsLogin(!isLogin)}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            background: "#2575fc",
            color: "#fff",
            border: "none",
          }}
        >
          {isLogin ? "Switch to Sign Up" : "Switch to Log In"}
        </button>
      </div>
    </div>
  );
}

export default App;

