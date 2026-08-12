"use client";
import { useState } from "react";
    
export default function Footer() {

    const [email, setEmail] = useState("");

  const handleClick = () => {
    if (email) {
      // Construct mailto link
      window.location.href = `mailto:${email}?subject=Welcome&body=Hello, thanks for signing up!`;
    } else {
      alert("Please enter an email address first.");
    }
  };


return <>
  <div className="container-fluid bg-dark footer mt-5 py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
            <div className="row g-5">
                <div className="col-lg-3 col-md-6">
                    <h5 className="text-white mb-4">Shivam Dairy Pvt. Ltd</h5>
                    <p className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Bhaktapur Industrial Area</p>
                    <p className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Byasi-15, Bhaktapur</p>
                    <p className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Bagmati, Nepal</p>

                    <p className="mb-2"><i className="fa fa-phone-alt me-3"></i>+01-6610704</p>
                    <p className="mb-2"><i className="fa fa-phone-alt me-3"></i>9851037564, 9841552810</p>
                    <h5 className="text-white mt-1">Sales and Marketing</h5>
                    <p className="mb-2"><i className="fa fa-phone-alt me-3"></i>9851037564, 9841552810</p>

                    <div className="d-flex pt-3">
                        {/* <a className="btn btn-square btn-secondary rounded-circle me-2" href="https://twitter.com"><i className="fab fa-twitter"></i></a> */}
                        <a className="btn btn-square btn-secondary rounded-circle me-2" href="https://www.facebook.com/shivamdairynp"><i className="fab fa-facebook-f"></i></a>
                        {/* <a className="btn btn-square btn-secondary rounded-circle me-2" href="https://www.youtube.com"><i className="fab fa-youtube"></i></a> */}
                        <a className="btn btn-square btn-secondary rounded-circle me-2" href="https://www.instagram.com/shivamdairy.np"><i className="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h5 className="text-white mb-4">Quick Links</h5>
                    <a className="btn btn-link" href="/about">About Us</a>
                    <a className="btn btn-link" href="/contact-us">Contact Us</a>
                    <a className="btn btn-link" href="/products">Our Products</a>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h5 className="text-white mb-4">Business Hours</h5>
                    <p className="mb-1">Sunday - Friday</p>
                    <h6 className="text-light">09:00 am - 07:00 pm</h6>
                    <p className="mb-1">Saturday</p>
                    <h6 className="text-light">Closed</h6>

                    
                </div>
                <div className="col-lg-3 col-md-6">
                    <h5 className="text-white mb-4">Talk about Us</h5>
                    <p>Refer a Friend</p>
                    <div className="position-relative w-100">
                        <input 
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                        className="form-control bg-transparent w-100 py-3 ps-4 pe-5" type="text" placeholder="Your email"/>
                            <button
        type="button"
        className="btn btn-secondary py-2 position-absolute top-0 end-0 mt-2 me-2"
        onClick={handleClick}
      >  Create</button>                   </div>
                </div>
            </div>
        </div>
    </div>
    <div className="container-fluid bg-secondary text-body copyright py-4">
        <div className="container">
            <div className="row">
                <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                    &copy; <a className="fw-semi-bold" href="#">Shivamdairy.com.np</a>, All Right Reserved.
                </div>
                <div className="col-md-6 text-center text-md-end">
                    Designed By <a className="fw-semi-bold" href="">Asim Ghimire</a>
                </div>
            </div>
        </div>
    </div></>;
}
