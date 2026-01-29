import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Team from './pages/Team';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Donate from './pages/Donate';

// Programs Pages
import Programs from './pages/programs'; // Main programs overview page
import ProgramEducation from './pages/programs/education';
import ProgramHealth from './pages/programs/health';
import ProgramSustainability from './pages/programs/sustainability';
import ProgramChildren from './pages/programs/children';
import ProgramCommunity from './pages/programs/community';

// Additional pages
import About from './pages/About';
import Volunteer from './pages/Volunteer';
import Impact from './pages/Impact';
import Stories from './pages/Stories';
import Careers from './pages/Careers';

// FAQ, Legal & Error pages
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar at the top */}
        <Navbar />
        
        {/* Main content area - flex-grow to push footer down */}
        <main className="flex-grow">
          <Routes>
            {/* Main Navigation Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<Donate />} />
            
            {/* Programs Routes */}
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/education" element={<ProgramEducation />} />
            <Route path="/programs/health" element={<ProgramHealth />} />
            <Route path="/programs/sustainability" element={<ProgramSustainability />} />
            <Route path="/programs/children" element={<ProgramChildren />} />
            <Route path="/programs/community" element={<ProgramCommunity />} />
            
            {/* Additional Pages */}
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/careers" element={<Careers />} />
            
            {/* FAQ & Legal Pages */}
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            
            {/* Program ID based routes */}
            <Route path="/programs/:id" element={<Programs />} />
            
            {/* 404 Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        
        {/* Footer at the bottom */}
        <Footer />
        
        {/* Chatbot - Fixed position, always visible */}
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;