import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>StyleHub Clothing Store</h1>

        <nav>
          <Link to="/register">Register</Link> |{" "}
          <Link to="/login">Login</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;