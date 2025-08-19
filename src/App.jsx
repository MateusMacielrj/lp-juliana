import Header from "./Componentes/Header/header";
import Hero from "./Componentes/Hero/hero";
import About from "./Componentes/About/about";
import Services from "./Componentes/Servicos/services";
import BeforeAfter from "./Componentes/BeforeAfter/beforeafater";
import Contact from "./Componentes/Contacts/contacts";
import Footer from "./Componentes/Footer/footer";

import "./Componentes/Header/header.css"
import "./Componentes/Hero/hero.css"
import "./Componentes/About/about.css"
import "./Componentes/Servicos/services.css"
import "./Componentes/BeforeAfter/beforeafater.css"
import "./Componentes/Contacts/contacts.css"
import "./Componentes/Footer/footer.css"
import ".//Geral.css"


function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Services />
      <BeforeAfter />
      <Contact />
      <Footer/>
    </div>
  );
}

export default App;
