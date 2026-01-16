import './Reset.css';
import "./Scss/style.css";
import { BrowserRouter, Routes, Route}  from 'react-router-dom';
import Home from "./Pages/Home";
import Portfolio from './Pages/Portfolio';
import Contact from './Pages/Contact';
import Graphics from './Pages/Graphics';


function App() {
  return (
    <BrowserRouter basename={window.location.pathname || ''} className="App">
      <Routes>
        <Route exact path="/" element={<Home />}/>
        <Route exact path="/portfolio" element={<Portfolio />}/>
        <Route exact path="/graphics" element={<Graphics />}/>
        <Route exact path="/contact" element={<Contact />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;