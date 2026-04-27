import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Components/Home';
import Contacts from './Components/Contacts';
import Weather from './Components/Weather';

function App() {
  return (

    <Router>
      <nav style={{ padding: '10px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
        <Link to="/contacts" style={{ marginRight: '10px' }} >Contact</Link>
        <Link to="/weather" style={{ marginRight: '10px' }} >Weather</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/weather" element={<Weather />} />
      </Routes>
    </Router>
   
  );
}

export default App;
