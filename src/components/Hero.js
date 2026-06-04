import "../css/hero.css";
function Hero({ image }) {
  return (
    <>
      <p className="para">
        <span className="para-text">Free shipping on orders over $50 amount</span>
      </p>
      <div>
        <img src={image} alt='Shop' className='shop-image' />
      </div>
    </>
  );
}

export default Hero;