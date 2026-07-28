import Image from "next/image";
import Slider from "./components/slider";
import AboutUs from "./components/aboutus";
import Header from "./components/header";
import Services from "./components/services";
import Products from "./components/products";
import WhyUs from "./components/whyus";
import Team from "./components/team";
import Testomonial from "./components/testomonial";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
    <div id="spinner" className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}></div>
    </div>
    <Header/>
    <Slider/>
    <AboutUs/>
    <WhyUs/>
    {/* <Services/> */}
    <Products/>
    {/* <Team/> */}
    {/* <Testomonial/> */}
    <Footer/> 
    </>
  );
}
