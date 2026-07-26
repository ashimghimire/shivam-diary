export default function AboutUs() {
  return <>
    <div className="container-xxl py-5">
        <div className="container">
            <div className="row g-5 align-items-end">
                <div className="col-lg-6">
                    <div className="row g-2">
                        <div className="col-6 position-relative wow fadeIn" data-wow-delay="0.7s">
                            <div className="about-experience bg-secondary rounded">
                                <h1 className="display-1 mb-0">25</h1>
                                <small className="fs-5 fw-bold">Years Experience</small>
                            </div>
                        </div>
                        <div className="col-6 wow fadeIn" data-wow-delay="0.1s">
                            <img className="img-fluid rounded" src="img/service-1.jpg" alt="Service 1"/>
                        </div>
                        <div className="col-6 wow fadeIn" data-wow-delay="0.3s">
                            <img className="img-fluid rounded" src="img/service-2.jpg" alt="Service 2"/>
                        </div>
                        <div className="col-6 wow fadeIn" data-wow-delay="0.5s">
                            <img className="img-fluid rounded" src="img/service-3.jpg" alt="Service 3"/>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <p className="section-title bg-white text-start text-primary pe-3">About Us</p>
                    <h1 className="mb-4">Know About Our Dairy Farm & Our History</h1>
                    <p className="mb-4">Shivam Dairy Pvt. Ltd. was established with a vision to provide fresh, pure, and nutritious dairy products.
                    </p>
                    <div className="row g-5 pt-2 mb-5">
                        <div className="col-sm-6">
                            <img className="img-fluid mb-4" src="img/service.png" alt="Service"/>
                            <h5 className="mb-3">Pure Dairy. Fresh Every Day.</h5>
                            <span>Delivering wholesome, hygienically processed dairy products that families trust. At Shivam
                            Dairy, we produce Standard Pasteurized Milk, Fresh Curd, and Pure Butter using
                            advanced processing methods and strict quality standards to ensure freshness, nutrition, and
                            great taste in every pack.</span>
                        </div>
                        <div className="col-sm-6">
                            <img className="img-fluid mb-4" src="img/product.png" alt="Product"/>
                            <h5 className="mb-3">Freshness You Can Trust</h5>
                            <span>At Shivam Dairy, quality begins at the source. We carefully collect fresh milk, process it
                            under hygienic conditions, and pasteurize it using modern technology to preserve its natural
                            goodness while ensuring safety and consistency. Every product is crafted with care so your
                            family enjoys dairy that&#39;s pure, nutritious, and delicious.</span>
                        </div>
                    </div>
                    <a className="btn btn-secondary rounded-pill py-3 px-5" href="/about">Explore More</a>
                </div>
            </div>
        </div>
    </div>

  </>;
}
