
 const HeroSection = () => {
   return (
    <main className="hero">
     <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam, sint!
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias tenetur consequuntur laborum harum doloremque a? Natus ipsa quod eum suscipit!
       
        </p>

        <div className="hero-btn">
            <button>Shop Now</button>
            <button>Category</button>
        </div>

        <div className="shopping">
            <p>Also Available on</p>
            <div className="brand-icons">
<img src="/images/amazon.png"/>
<img src="/images/flipkart.png"/>
            </div>
        </div>
     </div>
     <div className="hero-image">
        <img src="/images/shoe_image.png"/>
     </div>
    </main>
   )
 }
 
 export default HeroSection;