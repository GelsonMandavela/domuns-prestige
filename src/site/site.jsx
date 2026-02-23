import './site.css'
import Menu from "./components/menu"
import Banner from "./components/banner"
import Features from "./components/features"
import Carrossel from "./components/carrossel"
import Preços from "./components/preços"
import Footer from "./components/footer"

export default function Site(){
    return (<div className="site-page">
        <Menu/>
        <Banner/>
        <Carrossel/>
        <Preços/>        
        <Features/>
        <Footer/>
            </div>
    )
}
