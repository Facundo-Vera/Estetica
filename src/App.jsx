import AboutUs from './components/AboutUs'
import Footer from './components/Footer'
import Header from './components/Header'
import ListServiceCard from './components/ListServiceCard'
import MonitoringSection from './components/MonitoringSection'
import TratamentList from "./components/TratamentList"

const App = () => {
  return (
    <div>
      <Header/>
      <ListServiceCard/>
      <AboutUs/>
      <MonitoringSection/>
      <TratamentList/>
      <Footer/>
    </div>
  )
}

export default App