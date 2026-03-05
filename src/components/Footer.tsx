import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface-deep border-t border-primary/20 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center font-display font-bold text-sm text-foreground">S</div>
              <span className="font-display font-bold text-lg text-foreground">SAKA<span className="text-primary">GEARS</span></span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium gaming peripherals for players who demand the edge. Gear up. Play harder.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Shop</h4>
            <ul className="space-y-2">
              {['Mice', 'Keyboards', 'Headphones', 'Mousepads', 'Chairs', 'Accessories'].map(cat => (
                <li key={cat}><Link to={`/shop?category=${cat}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">{cat}</Link></li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              {['Contact Us', 'FAQ', 'Shipping Info', 'Returns', 'Warranty'].map(item => (
                <li key={item}><span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">{item}</span></li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {['Twitter/X', 'Discord', 'Instagram', 'YouTube'].map(social => (
                <span key={social} className="w-10 h-10 rounded-lg border border-primary/30 flex items-center justify-center text-xs text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
                  {social[0]}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 SakaGears. All rights reserved.</p>
          <div className="flex gap-3">
            {['Visa', 'MC', 'PayPal', 'Apple Pay'].map(method => (
              <span key={method} className="px-2 py-1 rounded border border-primary/10 text-xs text-muted-foreground">{method}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
