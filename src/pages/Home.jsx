
import Herosection from '../components/Herosection'
import CategorySection from '../components/CategorySection'
import Sellers from '../components/Sellers'
import Brand from '../components/Brand'
import Health from '../components/Health'
import HealthCareDesk from '../components/HealthCareDesk'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className='max-w-7xl min-h-screen bg-[#FFFFFF]'>
       <Herosection/>
       <CategorySection/>
       <Sellers/>
       <Brand/>
       <Health/>
      <HealthCareDesk/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}