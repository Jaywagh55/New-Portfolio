import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import CertificatesGallery from './components/CertificatesGallery';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css'

function App() {
 return (
    <div className="app">
      <Navbar />
      <main>
        <section id="home">
         <Hero />
       </section>
       <About />
       <Skills />
       <Certifications />
       <CertificatesGallery />
       <Projects />
       <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App
