import Image from "next/image";



export default function About() {
  return (
    <>
    <div className="container">
    <h1 className="text-left mt-5">About Us</h1>
    <h3 className="text-left mb-5">Our Story</h3>
    <div className="aboutus-wrapper row">
      
    <div className="aboutus-detail col-sm-6 col-md-6 col-lg-6">
    <p>Shivam Dairy Pvt. Ltd. was established with a vision to provide fresh, pure, and nutritious
dairy products while preserving the rich tradition of dairy craftsmanship. Our journey is built
on a strong foundation of quality, trust, and a passion for serving families with products they
can enjoy every day.</p>
<p>The founders of Shivam Dairy come from families with a rich heritage of traditional curd
making that spans around 100 years. Their knowledge, craftsmanship, and dedication have
been passed down through generations, forming the foundation of our commitment to
producing authentic, high-quality dairy products.</p>
<p>Established in <strong>2072 B.S.</strong>, Shivam Dairy Pvt. Ltd. combines traditional curd-making expertise
with modern processing technology and strict quality standards. We carefully source fresh
milk from local farmers and process every product under hygienic conditions to preserve its
freshness, safety, and nutritional value. Every batch reflects our unwavering commitment to
quality, ensuring that our customers receive dairy products they can trust and enjoy every day.</p>
    <p>Today, Shivam Dairy Pvt. Ltd. proudly offers a range of premium dairy products, including
fresh milk, curd, butter, and other nutritious dairy products. As we continue to grow, we
remain committed to supporting local dairy farmers, maintaining the highest quality
standards, and delivering products that bring health and happiness to every household.</p>
    </div>
    <div className="aboutus-image col-sm-6 col-md-6 col-lg-6">
      <Image src="/img/Poster3.png" alt="About Us" width={500} height={500} className="img-fluid rounded"/>
      {/* <div className="aboutus-image2 px-1"></div> */}
      {/* <Image src="/img/Curd500ml.png" alt="About Us" width={500} height={500} className="img-fluid rounded"/> */}
      </div>
      
    </div>
    </div>
    
    </>
  );
}