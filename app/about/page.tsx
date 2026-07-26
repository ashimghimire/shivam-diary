import Image from "next/image";

import Header from "../components/header";

import Footer from "../components/footer";
import Slider from "../components/slider";
import About from "./components/About";


export default function Home() {
  return (
    <>
    <div id="spinner" className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}></div>
    </div>
    <Header/>
    <About/>
    <Footer/> 
    </>
  );
}