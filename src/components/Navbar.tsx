import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Deals', to: '/shop?filter=deals' },
  { label: 'Categories', to: '/shop?view=categories' },
  { label: 'About', to: '/about' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-surface-deep/95 backdrop-blur-md border-b border-primary/20">
        <div className="container h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center font-display font-bold text-xl text-foreground">
              S
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-wide hidden sm:block">
              SAKA<span className="text-primary">GEARS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors duration-200 relative pb-1 ${
                  location.pathname === link.to
                    ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary'
                    : 'text-muted-foreground hover:text-hot'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(true)} className="text-muted-foreground hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/account?tab=wishlist" className="text-muted-foreground hover:text-primary transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </Link>
            <Link to="/cart" className="text-muted-foreground hover:text-primary transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-hot text-xs font-bold flex items-center justify-center text-foreground">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link to="/login" className="text-muted-foreground hover:text-primary transition-colors hidden sm:block">
              <User className="w-5 h-5" />
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-muted-foreground">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg pt-[72px]">
          <div className="flex flex-col items-center gap-8 pt-12">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl font-bold text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-primary-gaming px-8 py-3 rounded-lg font-heading font-semibold">
              Sign In
            </Link>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-start pt-32 px-4" onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-2xl" onClick={e => e.stopPropagation()}>
            <input
              autoFocus
              placeholder="Search gaming gear..."
              className="w-full text-2xl bg-transparent border-b-2 border-primary pb-4 text-foreground placeholder:text-muted-foreground focus:outline-none font-heading"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {['Mice', 'Keyboards', 'Headphones', 'Chairs'].map(cat => (
                <Link
                  key={cat}
                  to={`/shop?category=${cat}`}
                  onClick={() => setSearchOpen(false)}
                  className="px-4 py-2 rounded-full border border-primary/30 text-sm text-muted-foreground hover:bg-primary/10 hover:text-foreground transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
          <button onClick={() => setSearchOpen(false)} className="absolute top-8 right-8 text-muted-foreground hover:text-foreground">
            <X className="w-8 h-8" />
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
