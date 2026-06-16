import Hero from '../components/sections/Hero'
import Services from '../components/sections/Services'
import FeaturedCases from '../components/sections/FeaturedCases'
import Philosophy from '../components/sections/Philosophy'
import About from '../components/sections/About'
import CallToAction from '../components/sections/CallToAction'
import Footer from '../components/sections/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedCases />
      <Philosophy />
      <About />
      {/* <CallToAction /> */}
      <Footer />
    </>
  )
}
