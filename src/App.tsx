import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Nosotros from "./components/Nosotros"
import Tours from "./components/Tours"
import WhatsAppButton from "./components/WhatsAppButton"

function App() {
  return (
    <div className="bg-white">
      <Navbar />
      <Hero />
      <Nosotros />
      <Tours />
      <WhatsAppButton />
    </div>
  )
}

export default App