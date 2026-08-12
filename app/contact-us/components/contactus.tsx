import Image from "next/image";



export default function ContactUs() {
  return (
    <>
    <div className="container">
    <h1 className="text-left mt-5">Contact Us</h1>
    {/* <h3 className="text-left mb-5">Our Story</h3> */}
    <div className="aboutus-wrapper row">
      
    <div className="aboutus-detail col-sm-6 col-md-6 col-lg-6 col-xs-12">
    <span className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Bhaktapur Industrial Area</span><br/>
<span className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Byasi-15, Bhaktapur</span><br/>
<span className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Bagmati, Nepal</span><br/>
<hr/>
<span className="mb-2"><i className="fa fa-phone-alt me-3"></i><b><a href="https://wa.me/9851037564">9851037564</a>, <a href="https://wa.me/9841552810">9841552810</a></b></span>
   <hr/>
   <span className="bg-secondary text-white p-2">Sales & Marketting</span><br/><br/>
   <span className="mb-2"><i className="fa fa-phone-alt me-3"></i><b><a href="https://wa.me/9851037564">9851037564</a>, <a href="https://wa.me/9841552810">9841552810</a></b></span> <br/>

    </div>
    <div className="aboutus-image col-sm-6 col-md-6 col-lg-6 col-xs-12 mt-3">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4071904710513!2d85.4267953!3d27.673807099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1b8db11293d1%3A0x205a97a64bb7ebad!2sShivam%20Dairy%20Pvt.%20Ltd!5e0!3m2!1sen!2snp!4v1786514482842!5m2!1sen!2snp" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </div>
      
    </div>
    </div>
    
    </>
  );
}