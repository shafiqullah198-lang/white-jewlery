import { useState, useEffect } from "react";
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onCartClick: () => void;
}

const navLinks = [
  { label: "Collections", href: "#collections", hasDropdown: true },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Best Sellers", href: "#bestsellers" },
  { label: "Sale", href: "#sale", highlight: true },
  { label: "About", href: "#about" },
];

const categories = ["Earrings", "Necklaces", "Rings", "Bracelets", "Bangles", "Jewelry Sets"];

export function Header({ cartCount, wishlistCount, onCartClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div
        className="w-full text-center py-2 text-xs tracking-widest uppercase"
        style={{
          background: "linear-gradient(135deg, #C9A84C 0%, #E0C87A 50%, #C9A84C 100%)",
          color: "#fff",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        ✦ Free Shipping on Orders Over ₹999 &nbsp;|&nbsp; Use Code LUXURY15 for 15% Off ✦
      </div>

      <header
        className="sticky top-0 z-50 w-full transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(253,251,245,0.97)"
            : "rgba(253,251,245,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.25)" : "1px solid rgba(201,168,76,0.12)",
          boxShadow: scrolled ? "0 4px 32px rgba(201,168,76,0.12)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none select-none">
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "var(--rose-gold)",
                letterSpacing: "0.05em",
              }}
            >
              Rosella
            </span>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.55rem",
                letterSpacing: "0.35em",
                color: "var(--muted-foreground)",
                textTransform: "uppercase",
                marginTop: "-2px",
              }}
            >
              Luxury Jewels
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    className="flex items-center gap-1 transition-colors duration-200"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      letterSpacing: "0.04em",
                      color: dropdownOpen ? "var(--rose-gold)" : "var(--foreground)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-3 py-3 rounded-2xl shadow-xl min-w-48"
                        style={{
                          background: "#fff",
                          backdropFilter: "blur(24px)",
                          border: "1px solid rgba(201,168,76,0.2)",
                          boxShadow: "0 16px 40px rgba(201,168,76,0.12)",
                        }}
                      >
                        {categories.map((cat) => (
                          <a
                            key={cat}
                            href="#collections"
                            className="block px-5 py-2.5 text-sm transition-colors duration-150"
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              color: "var(--foreground)",
                            }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLElement).style.color = "var(--rose-gold)";
                              (e.currentTarget as HTMLElement).style.background = "var(--secondary)";
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLElement).style.color = "var(--foreground)";
                              (e.currentTarget as HTMLElement).style.background = "transparent";
                            }}
                          >
                            {cat}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-200 hover:opacity-70"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.875rem",
                    letterSpacing: "0.04em",
                    color: link.highlight ? "var(--rose-gold)" : "var(--foreground)",
                    fontWeight: link.highlight ? 600 : 400,
                  }}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-full transition-all duration-200 hover:bg-secondary"
              style={{ color: "var(--foreground)" }}
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <button
              className="p-2.5 rounded-full transition-all duration-200 hover:bg-secondary relative"
              style={{ color: "var(--foreground)" }}
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-white"
                  style={{ fontSize: "0.6rem", background: "var(--rose-gold)" }}
                >
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={onCartClick}
              className="p-2.5 rounded-full transition-all duration-200 hover:bg-secondary relative"
              style={{ color: "var(--foreground)" }}
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-white"
                  style={{ fontSize: "0.6rem", background: "var(--rose-gold)" }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="lg:hidden p-2.5 rounded-full transition-all duration-200 hover:bg-secondary ml-1"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
              style={{ color: "var(--foreground)" }}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4"
            style={{ background: "rgba(28,20,0,0.4)", backdropFilter: "blur(8px)" }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <div
                className="flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl"
                style={{ background: "#fff", border: "2px solid var(--rose-gold)" }}
              >
                <Search size={22} style={{ color: "var(--rose-gold)" }} />
                <input
                  autoFocus
                  placeholder="Search for earrings, necklaces, rings..."
                  className="flex-1 outline-none bg-transparent"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1.1rem",
                    color: "var(--foreground)",
                  }}
                />
                <button onClick={() => setSearchOpen(false)}>
                  <X size={20} style={{ color: "var(--muted-foreground)" }} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-[100] w-80 flex flex-col shadow-2xl"
            style={{ background: "#fff", borderLeft: "1px solid rgba(201,168,76,0.18)" }}
          >
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: "rgba(201,168,76,0.18)" }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "var(--rose-gold)", fontWeight: 600 }}>
                Rosella
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full hover:bg-secondary transition-colors"
                style={{ color: "var(--foreground)" }}
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex-1 p-6 flex flex-col gap-1">
              {categories.map((cat) => (
                <a
                  key={cat}
                  href="#collections"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-4 rounded-xl transition-colors hover:bg-secondary"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--foreground)", fontSize: "1rem" }}
                >
                  {cat}
                </a>
              ))}
              <div className="my-3 border-t" style={{ borderColor: "var(--border)" }} />
              <a
                href="#new-arrivals"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-4 rounded-xl transition-colors hover:bg-secondary"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--foreground)" }}
              >
                New Arrivals
              </a>
              <a
                href="#sale"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-4 rounded-xl transition-colors hover:bg-secondary"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--rose-gold)", fontWeight: 600 }}
              >
                Sale
              </a>
            </nav>
            <div className="p-6 border-t" style={{ borderColor: "var(--border)" }}>
              <button
                className="w-full py-3 rounded-full text-white font-medium transition-all hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, var(--rose-gold), #8B6914)", fontFamily: "'DM Sans', sans-serif", border: "none", cursor: "pointer" }}
              >
                Shop Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
