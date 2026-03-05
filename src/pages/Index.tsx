import { Link } from 'react-router-dom';
import { Mouse, Keyboard, Headphones, Square, Armchair, Monitor, Sparkles, Hand, Flame, ArrowRight, Mail } from 'lucide-react';
import heroMouseImg from '@/assets/hero-mouse.png';
import catMiceImg from '@/assets/category-mice-keyboards.jpg';
import catAudioImg from '@/assets/category-audio.jpg';
import catComfortImg from '@/assets/category-comfort.jpg';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const categoryIcons: Record<string, any> = { Mice: Mouse, Keyboards: Keyboard, Headphones: Headphones, Mousepads: Square, Chairs: Armchair, Desks: Monitor, Accessories: Sparkles, Gloves: Hand };

const categoryData = [
  { name: 'Mice', icon: Mouse }, { name: 'Keyboards', icon: Keyboard }, { name: 'Headphones', icon: Headphones },
  { name: 'Mousepads', icon: Square }, { name: 'Chairs', icon: Armchair }, { name: 'Desks', icon: Monitor },
  { name: 'Accessories', icon: Sparkles }, { name: 'Thumb Gloves', icon: Hand },
];

const Index = () => {
  const trendingProducts = products.filter(p => p.badge === 'HOT' || p.badge === 'SALE').slice(0, 4);
  const fallbackTrending = trendingProducts.length < 4 ? products.slice(0, 4) : trendingProducts;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px]">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-secondary/30 blur-[120px] animate-orb-move" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/20 blur-[100px] animate-orb-move" style={{ animationDelay: '-5s' }} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(320_50%_7%)_70%)]" />
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-foreground leading-[0.95] tracking-tight">
              GEAR UP.<br />
              <span className="text-gradient">PLAY HARDER.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
              Premium gaming peripherals for players who demand the edge. Every click, every move, every win.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary-gaming px-8 py-4 rounded-lg font-heading font-semibold text-lg inline-flex items-center gap-2">
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/shop?view=categories" className="btn-outline-gaming px-8 py-4 rounded-lg font-heading font-semibold text-lg">
                View Categories
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative animate-float">
              <img src={heroMouseImg} alt="Gaming Mouse" className="w-full max-w-md drop-shadow-[0_0_60px_hsl(347,100%,39%,0.4)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Strip */}
      <section className="py-8 border-y border-primary/10">
        <div className="container">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categoryData.map(cat => (
              <Link
                key={cat.name}
                to={`/shop?category=${cat.name}`}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-secondary border border-accent/30 text-sm font-heading font-medium text-foreground whitespace-nowrap hover:bg-primary hover:border-primary transition-colors duration-200 shrink-0"
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-20">
        <div className="container">
          <div className="flex items-center gap-3 mb-10">
            <Flame className="w-6 h-6 text-hot" />
            <h2 className="font-heading font-bold text-3xl text-foreground">TRENDING NOW</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fallbackTrending.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase (Bento) */}
      <section className="py-20">
        <div className="container">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-10">EXPLORE CATEGORIES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Mice & Keyboards', count: 42, img: catMiceImg },
              { title: 'Audio', count: 28, img: catAudioImg },
              { title: 'Comfort & Setup', count: 35, img: catComfortImg },
            ].map(cat => (
              <Link
                key={cat.title}
                to="/shop"
                className="relative group aspect-[4/3] rounded-xl overflow-hidden card-gaming"
              >
                <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-heading font-bold text-xl text-foreground">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{cat.count} Products</p>
                  <span className="inline-flex items-center gap-1 text-sm text-primary mt-3 font-medium group-hover:text-hot transition-colors">
                    Explore <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 gradient-section relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h40v40H0z\' fill=\'none\'/%3E%3Cpath d=\'M0 20h40M20 0v40\' stroke=\'%23fff\' stroke-width=\'.5\' opacity=\'.1\'/%3E%3C/svg%3E")' }} />
        <div className="container relative z-10 text-center">
          <Mail className="w-10 h-10 text-foreground mx-auto mb-4" />
          <h2 className="font-heading font-bold text-3xl text-foreground mb-3">Join the SakaGears Community</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Get exclusive deals, early access to new gear, and pro gaming tips.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input placeholder="Enter your email" className="flex-1 input-gaming px-4 py-3 rounded-lg" />
            <button className="btn-primary-gaming px-6 py-3 rounded-lg font-heading font-semibold whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
