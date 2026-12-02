import {
  ShoppingCart,
  UserRound,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../redux/slices/authSlice";
import { Link, useLocation, useNavigate } from "react-router-dom";

import logo from "../../assets/logos/logo.png";
import { toast } from "react-toastify";

function Navbar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 12);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    if (location.pathname !== "/") return;

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return undefined;
    }

    const updateActiveSection = () => {
      const sections = ["offers", "about", "gallery"];
      let current = "home";

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section && section.getBoundingClientRect().top <= 120) {
          current = sectionId;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [location.pathname]);

  const { isLoggedIn } = useSelector(
    (state) => state.auth
  );

  const cartItems = useSelector(
    (state) => state.cart?.items || []
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    dispatch(logoutUser());
    toast.success("You have been logged out.");
  };

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);
    navigate(`/#${sectionId}`);
  };

  const handleHomeClick = () => {
    if (location.pathname === "/" && !location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isSectionActive = (sectionId) =>
    location.pathname === "/" && activeSection === sectionId;

  const sectionLinkClass = (sectionId) =>
    `rounded-full px-4 py-3 transition duration-300 ${
      isSectionActive(sectionId)
        ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/10"
        : "text-white/70 hover:bg-white/5 hover:text-yellow-400"
    }`;

  const contactLinkClass =
    `rounded-full px-4 py-3 transition duration-300 ${
      location.pathname === "/contact"
        ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/10"
        : "text-white/70 hover:bg-white/5 hover:text-yellow-400"
    }`;

  return (
    <nav className={`fixed inset-x-0 top-0 z-[100] w-full text-white transition-all duration-300 ${
      isScrolled || location.pathname !== "/"
        ? "border-b border-yellow-400/10 bg-[#090b09]/95 shadow-xl shadow-black/20 backdrop-blur-xl"
        : "border-b border-transparent bg-transparent shadow-none backdrop-blur-0"
    }`}>

      <div className="mx-auto flex min-h-[72px] w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:min-h-[88px] sm:gap-3 sm:px-6 lg:px-10">

        {/* LOGO */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className="group flex shrink-0 items-center gap-2 text-white sm:gap-3"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:ring-yellow-400/50 sm:h-14 sm:w-14">
            <img
              src={logo}
              alt="CHANGARATH MART"
              className="h-8 w-8 object-contain sm:h-12 sm:w-12"
            />
          </div>

          <h1 className="whitespace-nowrap text-sm font-black tracking-wide text-white sm:text-lg lg:text-xl">
            CHANGARATH
            <span className="text-yellow-400"> MART</span>
          </h1>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold xl:flex">

          <Link
            to="/"
            onClick={handleHomeClick}
            className={`rounded-full px-5 py-3 transition duration-300 ${
              location.pathname === "/" && activeSection === "home"
                ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/10"
                : "text-white/70 hover:bg-white/5 hover:text-yellow-400"
            }`}
          >
            Home
          </Link>

          <Link
            to="/products"
            className={`rounded-full px-5 py-3 transition duration-300 ${
              location.pathname === "/products"
                ? "bg-yellow-400 text-black"
                : "text-white/70 hover:bg-white/5 hover:text-yellow-400"
            }`}
          >
            Products
          </Link>

          <button
            onClick={() => scrollToSection("offers")}
            className={sectionLinkClass("offers")}
          >
            Offers
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className={sectionLinkClass("about")}
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("gallery")}
            className={sectionLinkClass("gallery")}
          >
            Gallery
          </button>

          <Link
            to="/contact"
            className={contactLinkClass}
          >
            Contact
          </Link>

        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="rounded-xl border border-white/10 p-2 text-white transition hover:border-yellow-400/40 hover:text-yellow-400 sm:p-2.5 xl:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* CART */}
          <Link
            to="/cart"
            className="group relative flex items-center gap-2 rounded-full px-1.5 py-2 text-white/80 transition hover:text-yellow-400 sm:px-3 sm:py-2.5"
          >
            <ShoppingCart
              size={21}
              className="transition group-hover:scale-110"
            />

            <span className="hidden text-sm font-semibold xl:block">
              Cart
            </span>

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-yellow-400 px-1 text-[10px] font-black text-black ring-2 ring-[#090b09]">
                {cartCount}
              </span>
            )}
          </Link>

          {/* LOGIN / LOGOUT */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/5 px-3 py-2.5 text-sm font-semibold text-red-400 transition duration-300 hover:bg-red-500 hover:text-white sm:px-5"
            >
              <UserRound size={18} />
              <span className="hidden sm:inline">
                Logout
              </span>
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/5 px-3 py-2.5 text-sm font-semibold text-yellow-300 transition duration-300 hover:bg-yellow-400 hover:text-black sm:px-5"
            >
              <UserRound size={18} />
              <span className="hidden sm:inline">
                Login / Signup
              </span>
            </Link>
          )}

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-yellow-400/10 bg-[#090b09] px-5 py-5 shadow-2xl xl:hidden">

          <div className="mx-auto flex max-w-[1600px] flex-col gap-2 text-sm font-semibold">

            <Link
              onClick={handleHomeClick}
              to="/"
              className="rounded-xl px-4 py-3 text-white/80 transition hover:bg-yellow-400/10 hover:text-yellow-400"
            >
              Home
            </Link>

            <Link
              onClick={() => setMenuOpen(false)}
              to="/products"
              className="rounded-xl px-4 py-3 text-white/80 transition hover:bg-yellow-400/10 hover:text-yellow-400"
            >
              Products
            </Link>

            {[
              ["offers", "Offers"],
              ["about", "About"],
              ["gallery", "Gallery"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => {
                  setMenuOpen(false);
                  scrollToSection(id);
                }}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-left transition ${
                  isSectionActive(id)
                    ? "bg-yellow-400 text-black"
                    : "text-white/80 hover:bg-yellow-400/10 hover:text-yellow-400"
                }`}
              >
                {label}
                <ChevronDown size={15} className="-rotate-90" />
              </button>
            ))}

            <Link
              onClick={() => setMenuOpen(false)}
              to="/contact"
              className={`flex items-center justify-between rounded-xl px-4 py-3 transition ${
                location.pathname === "/contact"
                  ? "bg-yellow-400 text-black"
                  : "text-white/80 hover:bg-yellow-400/10 hover:text-yellow-400"
              }`}
            >
              Contact
            </Link>

          </div>
        </div>
      )}

    </nav>
  );
}

export default Navbar;
