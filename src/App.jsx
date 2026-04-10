import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Docs from "./pages/Docs";
import Interactive from "./pages/Interactive";
import Setting from "./pages/Setting";
import Navbar from "./components/Navbar"
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
          <Route path="/home" element={<Home/>}/>
          <Route path="docs" element={<Docs />} />
          <Route path="interact" element={< Interactive/>} />
          <Route path="settings" element={<Setting />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;