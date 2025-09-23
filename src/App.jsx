import { Element } from "react-scroll"
import ScrollUp from "./Components/ScrollUp/ScrollUp"
import Hero from "./Components/Hero"
import WhoWeAre from "./Components/WhoWeAre"
import Services from "./Components/Service"
import Testimonials from "./Components/Testimonials"
import WhyUs from "./Components/WhyUs"
import ContactUs from "./Components/ContactUs"
import Layout from "./Components/Layout"

function App() {

  return (
      <Layout>
        <Element name="Home">
          <Hero />
        </Element>

        <Element name="About">
          <WhoWeAre />
        </Element>

        <Element name="Services">
          <Services />
        </Element>

        <Element name="Testimonials">
          <Testimonials />
        </Element>

        <Element name="Why Us">
          <WhyUs />
        </Element>

        <Element name="Contact Us">
          <ContactUs />
        </Element>

        <ScrollUp />
      </Layout>
  )
}

export default App
