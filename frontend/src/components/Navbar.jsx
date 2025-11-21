import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ResourceList from "./pages/ResourceList";
import Upload from "./pages/Upload";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <Navbar />

      <div className="px-6 py-6">
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/resources" element={<ResourceList />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
