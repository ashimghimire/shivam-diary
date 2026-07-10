export default function Services() {
  return <>
  <div className="container-xxl py-5">
        <div className="container">
            <div className="text-center mx-auto pb-4 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '500px' }}>
                <p className="section-title bg-white text-center text-primary px-3">Our Services</p>
                <h1 className="mb-5">Services That We Offer For Entrepreneurs</h1>
            </div>
            <div className="row gy-5 gx-4">
                <div className="col-lg-4 col-md-6 pt-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="service-item d-flex h-100">
                        <div className="service-img">
                            <img className="img-fluid" src="img/service-1.jpg" alt=""/>
                        </div>
                        <div className="service-text p-5 pt-0">
                            <div className="service-icon">
                                <img className="img-fluid rounded-circle" src="img/service-1.jpg" alt=""/>
                            </div>
                            <h5 className="mb-3">Best Animal Selection</h5>
                            <p className="mb-4">Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.</p>
                            <a className="btn btn-square rounded-circle" href=""><i className="bi bi-chevron-double-right"></i></a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="service-item d-flex h-100">
                        <div className="service-img">
                            <img className="img-fluid" src="img/service-2.jpg" alt=""/>
                        </div>
                        <div className="service-text p-5 pt-0">
                            <div className="service-icon">
                                <img className="img-fluid rounded-circle" src="img/service-2.jpg" alt=""/>
                            </div>
                            <h5 className="mb-3">Breeding & Veterinary</h5>
                            <p className="mb-4">Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.</p>
                            <a className="btn btn-square rounded-circle" href=""><i className="bi bi-chevron-double-right"></i></a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="service-item d-flex h-100">
                        <div className="service-img">
                            <img className="img-fluid" src="img/service-3.jpg" alt=""/>
                        </div>
                        <div className="service-text p-5 pt-0">
                            <div className="service-icon">
                                <img className="img-fluid rounded-circle" src="img/service-3.jpg" alt=""/>
                            </div>
                            <h5 className="mb-3">Care & Milking</h5>
                            <p className="mb-4">Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.</p>
                            <a className="btn btn-square rounded-circle" href=""><i className="bi bi-chevron-double-right"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div></>;
}
