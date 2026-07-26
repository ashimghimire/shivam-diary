export default function Products() {
  return <>
   <div className="container-xxl py-5">
        <div className="container">
            <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '500px' }}>
                <p className="section-title bg-white text-center text-primary px-3">Our Products</p>
                <h1 className="mb-5">Our Dairy Products For Healthy Living</h1>
            </div>
            <div className="row gx-4">
                <div className="col-md-4 col-lg-4 col-xl-4 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="product-item">
                        <div className="position-relative">
                            <img className="img-fluid" src="img/product-1.png" alt="" />
                            <div className="product-overlay">
                                <a className="btn btn-square btn-secondary rounded-circle m-1" href=""><i className="bi bi-link"></i></a>
                                {/* <a className="btn btn-square btn-secondary rounded-circle m-1" href=""><i className="bi bi-cart"></i></a> */}
                            </div>
                        </div>
                        <div className="text-center p-4">
                            <a className="d-block h5" href="">Fresh Milk</a>
                            <p className="text-muted">Rich in essential nutrients and carefully pasteurized to deliver freshness, purity, and
consistent quality. Ideal for drinking, tea, coffee, cooking, and everyday nutrition.</p>
                            {/* <span className="text-primary me-1">$19.00</span>
                            <span className="text-decoration-line-through">$29.00</span> */}
                        </div>
                    </div>
                </div>
                <div className="col-md-4 col-lg-4 col-xl-4 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="product-item">
                        <div className="position-relative">
                            <img className="img-fluid" src="img/product-2.png" alt="" />
                            <div className="product-overlay">
                                {/* <a className="btn btn-square btn-secondary rounded-circle m-1" href=""><i className="bi bi-link"></i></a> */}
                                {/* <a className="btn btn-square btn-secondary rounded-circle m-1" href=""><i className="bi bi-cart"></i></a> */}
                            </div>

                        </div>
                        <div className="text-center p-4">
                            <a className="d-block h5" href="">Fresh Curd</a>
                            <span>Prepared from high-quality milk, our curd offers a smooth texture, rich taste, and natural
freshness that complements every meal.</span>
                            
                        </div>
                    </div>
                </div>
                <div className="col-md-4 col-lg-4 col-xl-4 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="product-item">
                        <div className="position-relative">
                            <img className="img-fluid" src="img/product-3.png" alt="" />
                            <div className="product-overlay">
                                {/* <a className="btn btn-square btn-secondary rounded-circle m-1" href=""><i className="bi bi-link"></i></a> */}
                                {/* <a className="btn btn-square btn-secondary rounded-circle m-1" href=""><i className="bi bi-cart"></i></a> */}
                            </div>
                        </div>
                        <div className="text-center p-4">
                            <a className="d-block h5" href="">Pure Butter</a>
                            <span>Made from fresh cream, Shivam Dairy Butter delivers a rich, creamy flavour that&#39;s perfect for
breakfast, cooking, baking, and traditional recipes.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div></>;
}
