
import { Link } from "react-router-dom";
import { ShoppingBag, MapPin, Phone, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-blue px-6 py-12 text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 sm:grid-cols-2 lg:grid-cols-4">

        <div>
          <h2 className="text-2xl font-black">
            CHANGARATH <span className="text-cyan-400">MART</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/50">
            Your neighbourhood store for everyday essentials and quality products.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-cyan-400">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <Link to="/" className="hover:text-cyan-400">Home</Link>
            <Link to="/products" className="hover:text-cyan-400">Products</Link>
            <Link to="/cart" className="hover:text-cyan-400">Cart</Link>
            <Link to="/wishlist" className="hover:text-cyan-400">Wishlist</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-cyan-400">Customer Service</h3>
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <Link to="/orders" className="hover:text-cyan-400">My Orders</Link>
            <Link to="/login" className="hover:text-cyan-400">My Account</Link>
            <Link to="/contact" className="hover:text-cyan-400">Contact Us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-cyan-400">Contact</h3>
          <div className="flex flex-col gap-4 text-sm text-white/60">
            <p className="flex items-center gap-2">
              <MapPin size={17} /> Chooralmala, Wayanad, Kerala
            </p>
            <p className="flex items-center gap-2">
              <Phone size={17} /> Contact information
            </p>
            <p className="flex items-center gap-2">
              <Mail size={17} /> Email information
            </p>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row">
        <p>© {new Date().getFullYear()} CHANGARATH MART. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <ShoppingBag size={16} /> Happy Shopping!
        </p>
      </div>
    </footer>
  );
}

export default Footer;
