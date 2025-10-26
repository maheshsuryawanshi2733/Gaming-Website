import Header from "./components/Header"
import Hero from "./components/Hero"
import Agents from "./components/Agents"
import Maps from "./components/Maps"
import Store from "./components/Store"
import Footer from "./components/Footer"


const App = () => {
  return (
    <div>
      <Header />
      <Hero id="hero" />
      <Agents id="agents" />
      <Maps id="maps" />
      <Store id="store" />
      <Footer id="footer" />
    </div>
  )
}

export default App