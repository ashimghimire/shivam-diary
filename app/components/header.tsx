"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY >= 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <>
    <div className="container-fluid bg-dark px-0">
        <div className="row g-0 d-none d-lg-flex">
            <div className="col-lg-6 ps-5 text-start">
                <div className="h-100 d-inline-flex align-items-center text-light">
                    <a className="btn btn-link text-light" href="https://www.facebook.com/shivamdairynp"><i className="fab fa-facebook-f"></i></a>
                    {/* <a className="btn btn-link text-light" href=""><i className="fab fa-twitter"></i></a> */}
                    {/* <a className="btn btn-link text-light" href=""><i className="fab fa-linkedin-in"></i></a> */}
                    <a className="btn btn-link text-light" href="https://www.instagram.com/shivamdairy.np"><i className="fab fa-instagram"></i></a>
                </div>
            </div>
            <div className="col-lg-6 text-end">
                <div className="h-100 bg-secondary d-inline-flex align-items-center text-dark py-1 px-3">
                    <span className="me-2 fw-semi-bold"><i className="fa fa-phone-alt me-2"></i></span>
                    <span><strong><a className="text-decoration-underline" href="https://wa.me/9779851037564" target="_blank">+977 9851037564</a>, <a className="text-decoration-underline" href="https://wa.me/9779841552810" target="_blank">+977 9841552810</a></strong></span>
                </div>
            </div>
        </div>
    </div>

    <nav className={`navbar navbar-expand-lg bg-white navbar-light sticky-top py-1 px-3 px-lg-4 ${showNav ? "d-block" : "d-none"}`} style={{ maxHeight: "100px", zIndex: 1050, top: 0 }}>
        <div style={{ width: "auto" }} className="d-flex align-items-center justify-content-between w-100">
        <div className="col-md-6 col-xs-2 col-sm-6 d-flex">
        <a href="#" className="navbar-brand d-flex align-items-center">
            <img
                src="/img/logo-shivam.png"
                alt="Shivam Dairy Logo"
                className="img-fluid"
                style={{ maxHeight: "90px", width: "auto" }}
            />
        </a>
        </div>

        <div className="col-md-6 col-sm-6 col-xs-6 d-none d-md-flex ">
        <ul className="navbar-nav ms-auto">
               <li className="nav-item"><a className="nav-link" href="#"><i className="bi bi-house-door-fill"></i></a></li>
        <li className="nav-item"><a className="nav-link" href="/products">Products</a></li>
        <li className="nav-item"><a className="nav-link" href="/about">About Us</a></li>
                <li className="nav-item"><a className="nav-link" href="/contact-us">Contact Us</a></li>
        {/* <li className="nav-item"><a className="nav-link" href="/contact">Contact</a></li> */}
        </ul>
       </div>
       <div className="col-md-6 col-sm-6 col-xs-6 d-flex d-md-none justify-content-end">
       <ul>
        <li className="nav-item dropdown">
        <a
            className="nav-link dropdown-toggle"
            href="#"
            id="navbarDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
        >
            <span className="navbar-toggler-icon"></span>
        </a>
        <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><a className="dropdown-item" href="/products">Products</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="/about">About Us</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="/faq">FAQ</a></li>
        </ul>
        </li>

        </ul>  
              </div>          
        </div>
    
        {/* <button type="button" className="navbar-toggler me-0" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="navbar-toggler-icon"></span>
        </button> */}
        {/* <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto p-1 p-lg-0">
                <a href="index.html" className="nav-item nav-link active">Home</a>
                <a href="about.html" className="nav-item nav-link">About</a>
                <a href="service.html" className="nav-item nav-link">Services</a>
                <a href="product.html" className="nav-item nav-link">Products</a>
                <div className="nav-item dropdown">
                    <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                    <div className="dropdown-menu bg-light m-0">
                        <a href="gallery.html" className="dropdown-item">Gallery</a>
                        <a href="feature.html" className="dropdown-item">Features</a>
                        <a href="team.html" className="dropdown-item">Our Team</a>
                        <a href="testimonial.html" className="dropdown-item">Testimonial</a>
                        <a href="404.html" className="dropdown-item">404 Page</a>
                    </div>
                </div>
                <a href="contact.html" className="nav-item nav-link">Contact</a>
            </div>
            <div className="border-start ps-2 d-none d-lg-block">
                <button type="button" className="btn btn-sm p-0"><i className="fa fa-search"></i></button>
            </div>
        </div> */}
    </nav>
  </>;
}
