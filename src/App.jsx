import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import './App.css'
import Affiliations from './components/Affiliations'
import Mission from './components/Mission'
import WhyChooseUs from './sections/WhyChooseUs'
import RealTimeVisibility from './sections/RealTimeVisibility'
import TechStack from './sections/TechStack'
import FeaturedSuccess from './sections/FeaturedSuccess'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import Footer from './sections/Footer'
import Products from './sections/Products'
import Services from './sections/Services'
import FoundersProgram from './sections/FoundersProgram'
import ContactFormProvider from './components/ContactFormProvider'
import TermsOfService from './sections/TermsOfService'

function Home() {
  return (
    <main className="app-container">
      <Navbar />
      <Hero />
      <div className="capabilities-marquee" aria-hidden="true">
        <div className="capabilities-marquee-track">
          {['AI engineering', 'Custom software', 'Product design', 'Cloud & infrastructure', 'Automation', 'AI engineering', 'Custom software', 'Product design', 'Cloud & infrastructure', 'Automation'].map((capability, index) => (
            <span key={`${capability}-${index}`}>{capability}</span>
          ))}
        </div>
      </div>
      <Affiliations />
      <Mission />
      <WhyChooseUs />
      <RealTimeVisibility />
      <TechStack />
      <FeaturedSuccess />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}


function App() {
  return (
    <ContactFormProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/founders-program" element={<FoundersProgram />} />
        <Route path="/founders" element={<FoundersProgram />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
      </Routes>
    </ContactFormProvider>
  )
}

export default App
