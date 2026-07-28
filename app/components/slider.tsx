export default function Slider() {
  return <>
    <div className="container-fluid px-0 mb-5 position-relative">
            <nav className="bg-transparent position-absolute top-0 start-0 w-100 px-3 px-lg-4" style={{ zIndex: 10 }}>
        <a href="#" className="navbar-brand d-flex align-items-center px-2">
            <img
                src="/img/logo-shivam.png"
                alt="Shivam Dairy Logo"
                className="img-fluid bg-transparent rounded-circle"
                style={{ maxHeight: "90px", width: "90px", objectFit: "cover" }}
            />
        </a>
    </nav>
        <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner h-180">
                <div className="carousel-item active">
                    <img className="w-100 img-fluid" src="/img/carousel-1.png" alt="Carousel Image 1"/>
                    <div className="carousel-caption">
                        <div className="container">
                            <div className="row justify-content-start">
                                <div className="col-lg-8 text-start">
                                    {/* <p className="fs-4 text-white">Welcome to our dairy farm</p> */}
                                    {/* <h1 className="display-1 text-white mb-5 animated slideInRight">The Farm of Dairy products</h1> */}
                                    {/* <a href="" className="btn btn-secondary rounded-pill py-3 px-5 animated slideInRight">Explore More</a> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="carousel-item">
                    <img className="w-100 img-fluid" src="/img/carousel-2.png" alt="Image"/>
                    <div className="carousel-caption">
                        <div className="container">
                            <div className="row justify-content-end">
                                <div className="col-lg-8 text-end">
                                    {/* <p className="fs-4 text-white">Welcome to our dairy farm</p> */}
                                    {/* <h1 className="display-1 text-white mb-5 animated slideInRight">Best Organic Dairy Products</h1> */}
                                    {/* <a href="" className="btn btn-secondary rounded-pill py-3 px-5 animated slideInLeft">Explore More</a> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#header-carousel"
                data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#header-carousel"
                data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    </div>
    </>;
}
