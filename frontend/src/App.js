import { Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Prof from './pages/Prof';
import Etud from './pages/Etud';
import './index.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/prof" element={<Prof />} />
      <Route path="/etud" element={<Etud />} />
    </Routes>
  );
}

export default App;
