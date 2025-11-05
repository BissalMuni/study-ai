import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import MidjourneyGuide from './pages/guides/MidjourneyGuide';
import DallEGuide from './pages/guides/DallEGuide';
import LeonardoGuide from './pages/guides/LeonardoGuide';
import RunwayGuide from './pages/guides/RunwayGuide';
import PikaGuide from './pages/guides/PikaGuide';
import LumaGuide from './pages/guides/LumaGuide';
import HeyGenGuide from './pages/guides/HeyGenGuide';
import SynthesiaGuide from './pages/guides/SynthesiaGuide';
import DIDGuide from './pages/guides/DIDGuide';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Image AI Tools */}
            <Route path="/guide/midjourney" element={<MidjourneyGuide />} />
            <Route path="/guide/dalle" element={<DallEGuide />} />
            <Route path="/guide/leonardo" element={<LeonardoGuide />} />
            {/* Video AI Tools */}
            <Route path="/guide/runway" element={<RunwayGuide />} />
            <Route path="/guide/pika" element={<PikaGuide />} />
            <Route path="/guide/luma" element={<LumaGuide />} />
            {/* Avatar AI Tools */}
            <Route path="/guide/heygen" element={<HeyGenGuide />} />
            <Route path="/guide/synthesia" element={<SynthesiaGuide />} />
            <Route path="/guide/did" element={<DIDGuide />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
