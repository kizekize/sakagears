import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Gamepad2, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/formatPrice';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();
  const shipping = subtotal > 175000 ? 0 : 34900;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-[72px]">
        <div className="container py-10">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-8">Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <Gamepad2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h2 className="font-heading text-xl text-foreground mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Time to gear up!</p>
              <Link to="/shop" className="btn-primary-gaming px-8 py-3 rounded-lg font-heading font-semibold inline-block">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-3 space-y-4">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="card-gaming p-4 flex gap-4">
                    <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${product.id}`} className="font-heading font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1">{product.category}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(product.id, quantity - 1)} className="w-8 h-8 rounded border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary/10 transition-colors">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono-price text-sm w-8 text-center text-foreground">{quantity}</span>
                          <button onClick={() => updateQuantity(product.id, quantity + 1)} className="w-8 h-8 rounded border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary/10 transition-colors">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-mono-price font-semibold text-hot">{formatPrice(product.price * quantity)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-primary transition-colors self-start">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-2">
                <div className="glass-card rounded-xl p-6 sticky top-[92px]">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-6">Order Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                       <span className="font-mono-price">{formatPrice(subtotal)}</span>
                     </div>
                     <div className="flex justify-between text-muted-foreground">
                       <span>Shipping</span>
                       <span className="font-mono-price">{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                     </div>
                     <div className="flex justify-between text-muted-foreground">
                       <span>Tax (10%)</span>
                       <span className="font-mono-price">{formatPrice(tax)}</span>
                     </div>
                  </div>

                  {/* Promo */}
                  <div className="mt-6">
                    <div className="flex gap-2">
                      <input placeholder="Promo code" className="flex-1 input-gaming px-3 py-2 rounded-lg text-sm" />
                      <button className="btn-outline-gaming px-4 py-2 rounded-lg text-sm">Apply</button>
                    </div>
                  </div>

                  <div className="border-t border-primary/10 mt-6 pt-4">
                    <div className="flex justify-between items-baseline">
                      <span className="font-heading font-semibold text-foreground">Total</span>
                      <span className="font-mono-price font-bold text-2xl text-hot">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <button className="w-full btn-primary-gaming py-4 rounded-lg font-heading font-semibold text-lg mt-6">
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
