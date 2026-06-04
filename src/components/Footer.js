import { Link } from "react-router-dom";
import "../css/footer.css";

function Footer() {
  return (
    <>
      <div className="footer" data-aos="fade-up">

        <div>
          <h2>MINA</h2>
          <div className="social-icons">
            <i class="fa-brands fa-twitter"></i>
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-instagram"></i>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/contact">Contact</Link>
          <Link to="/return">Returns</Link>
          <Link to="/Payments & Delivery">Payments & Delivery</Link>
        </div>

      </div>
    </>
  );
}

export default Footer;