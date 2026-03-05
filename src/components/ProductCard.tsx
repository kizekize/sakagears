import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/formatPrice';

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <div className="card-gaming group overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-surface-elevated">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2 py-1 rounded text-xs font-bold font-heading ${
            product.badge === 'SALE' ? 'bg-primary text-foreground' :
            product.badge === 'HOT' ? 'bg-hot text-foreground' :
            'gradient-primary text-foreground'
          }`}>
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-muted-foreground font-heading uppercase tracking-wider">{product.category}</span>
        <Link to={`/product/${product.id}`} className="font-heading font-semibold text-foreground mt-1 hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </Link>

        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-hot text-hot' : 'text-muted-foreground/30'}`} />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
        </div>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono-price font-semibold text-hot text-lg">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="font-mono-price text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center text-foreground hover:scale-110 transition-transform"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
