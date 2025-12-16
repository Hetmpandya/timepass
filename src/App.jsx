import Card from "./assets/Components/Card"
import Contact from "./assets/Components/Contact"
import Hero from "./assets/Components/Hero"
import Navbar from "./assets/Components/Navbar"
import Partner from "./assets/Components/Partner"
import Footer from "./assets/Components/Footer"


function App() {
 

  return (
    <div>
      <Navbar/>
      <Hero/>
      <Partner/>  

      <div className="flex flex-row flex-wrap justify-evenly  gap-1"  >

      <Contact img="https://imgd.aeplcdn.com/664x374/n/cw/ec/44709/fortuner-exterior-right-front-three-quarter-28.png?isig=0&q=80" title="Toyota Fortuner" description="Top Things to Know About Toyota Fortuner" price="Rs. 33.65 - 48.85 Lakh"/>
      <Contact img="https://imgd.aeplcdn.com/664x374/n/cw/ec/37640/endeavour-exterior-right-front-three-quarter-149473.jpeg?q=80" title="Ford Endeavour" description="Ford Endeavour is a 7 seater SUV with 7 variants." price="Rs. 29.20 - 36.27 Lakh"/>
      <Contact img="https://imgd.aeplcdn.com/664x374/n/cw/ec/129689/gloster-exterior-right-front-three-quarter-5.png?isig=0&q=80" title="MG Gloster" description="The MG Gloster is a huge full-size SUV with an imposing road presence." price="Rs. 38.33 - 43.74 Lakh"/>
      <Contact img="https://imgd.aeplcdn.com/664x374/n/cw/ec/55215/defender-exterior-right-front-three-quarter-23.png?isig=0&q=80" title="Defender" description="The Land Rover Defender's BMW-supplied 4.4-litre V8 makes it a dualist." price="Rs. 98.00 Lakh - 2.42 Crore"/>
      <Contact img="https://imgd.aeplcdn.com/664x374/n/cw/ec/150621/g-class-exterior-right-front-three-quarter-8.jpeg?isig=0&q=80" title="Mercedes-Benz G-Class" description="The Mercedes G-Class is an iconic SUVs that embodies the old-school boxy SUV body style." price="Rs. 2.90 Crore"/>
      <Contact img="https://imgd.aeplcdn.com/664x374/n/cw/ec/139739/land-cruiser-exterior-right-front-three-quarter-3.png?isig=0&q=80" title="Toyota Land Cruiser" description="The Toyota Land Cruiser (LC300) has an unmissable road presence." price="Rs. 2.16 - 2.25 Crore"/>

      </div>

      <Card/>
      <Footer/>
    </div>
  )
}

export default App
