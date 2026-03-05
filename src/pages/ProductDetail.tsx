import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Minus, Plus, Truck, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/formatPrice';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [openSpec, setOpenSpec] = useState<string | null>('Key Specs');

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground text-lg">Product not found.</p>
          <Link to="/shop" className="text-primary hover:underline mt-4 inline-block">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const specGroups = {
    'Key Specs': Object.entries(product.specs).slice(0, 3),
    'All Specifications': Object.entries(product.specs),
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-[72px]">
        <div className="container py-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category}`} className="hover:text-primary">{product.category}</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          {/* Product */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Image Gallery */}
            <div className="lg:col-span-3">
              <div className="relative glass-card rounded-xl overflow-hidden aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                {product.badge && (
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-sm font-bold font-heading ${
                    product.badge === 'SALE' ? 'bg-primary text-foreground' :
                    product.badge === 'HOT' ? 'bg-hot text-foreground' :
                    'gradient-primary text-foreground'
                  }`}>{product.badge}</span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <span className="text-xs text-muted-foreground font-heading uppercase tracking-widest">{product.category}</span>
              <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground mt-2">{product.name}</h1>

              <div className="flex items-center gap-2 mt-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-hot text-hot' : 'text-muted-foreground/30'}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>

              <div className="flex items-baseline gap-3 mt-6">
                <span className="font-mono-price font-bold text-3xl text-hot">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="font-mono-price text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                )}
              </div>

              <p className="text-muted-foreground mt-4 leading-relaxed">{product.description}</p>

              {/* Quantity */}
              <div className="mt-6">
                <span className="text-sm text-muted-foreground mb-2 block">Quantity</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-lg border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary/10 transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono-price text-lg w-12 text-center text-foreground">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-lg border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary/10 transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={() => { for (let i = 0; i < quantity; i++) addToCart(product); }}
                  className="w-full btn-primary-gaming py-4 rounded-lg font-heading font-semibold text-lg"
                >
                  Add to Cart
                </button>
                <button className="w-full btn-outline-gaming py-3 rounded-lg font-heading font-medium flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" /> Add to Wishlist
                </button>
              </div>

              {/* Specs Accordion */}
              <div className="mt-8 space-y-2">
                {Object.entries(specGroups).map(([title, entries]) => (
                  <div key={title} className="border border-primary/10 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setOpenSpec(openSpec === title ? null : title)}
                      className="w-full flex justify-between items-center px-4 py-3 text-sm font-heading font-medium text-foreground hover:bg-surface-elevated transition-colors"
                    >
                      {title}
                      {openSpec === title ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {openSpec === title && (
                      <div className="px-4 pb-3 space-y-2">
                        {entries.map(([key, val]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-muted-foreground font-mono-price">{key}</span>
                            <span className="text-foreground">{val}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Shipping Badge */}
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="w-4 h-4 text-primary" />
                <span>Free shipping on orders over ₮175,000</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-16">
            <div className="flex border-b border-primary/10">
              {(['description', 'specs', 'reviews'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-heading font-medium capitalize transition-colors ${
                    activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="py-8">
              {activeTab === 'description' && <p className="text-muted-foreground leading-relaxed max-w-3xl">{product.description} Designed with competitive gamers in mind, this product delivers exceptional performance, durability, and style. Built with premium materials and backed by our 2-year warranty.</p>}
              {activeTab === 'specs' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between p-3 rounded-lg bg-surface-elevated">
                      <span className="text-muted-foreground font-mono-price text-sm">{key}</span>
                      <span className="text-foreground text-sm font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'reviews' && (
                <div className="space-y-6 max-w-2xl">
                  {[
                    { name: 'Alex G.', rating: 5, text: 'Absolutely love this! Perfect for competitive gaming.', date: '2 weeks ago' },
                    { name: 'Sarah M.', rating: 4, text: 'Great build quality and performance. Slight learning curve.', date: '1 month ago' },
                    { name: 'Jake T.', rating: 5, text: 'Best purchase I\'ve made for my setup. Highly recommend!', date: '2 months ago' },
                  ].map((review, i) => (
                    <div key={i} className="card-gaming p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-semibold text-foreground">{review.name}</span>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <div className="flex mt-1">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className={`w-3 h-3 ${j < review.rating ? 'fill-hot text-hot' : 'text-muted-foreground/30'}`} />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{review.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-8">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;
