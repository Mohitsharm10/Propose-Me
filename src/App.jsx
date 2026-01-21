import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './Components/Home.jsx'
import Preview from './Components/Preview.jsx';
import Final from "./Components/Final.jsx";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/final" element={<Final />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
