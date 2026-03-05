import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Heart, MapPin, Shield, LogOut, Camera } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/formatPrice';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'security', label: 'Security', icon: Shield },
];

const mockOrders = [
  { id: 'ORD-001', date: 'Feb 28, 2026', status: 'Delivered', total: 734800, items: 2 },
  { id: 'ORD-002', date: 'Mar 2, 2026', status: 'Shipped', total: 524900, items: 1 },
  { id: 'ORD-003', date: 'Mar 5, 2026', status: 'Processing', total: 119900, items: 1 },
];

const statusColors: Record<string, string> = {
  Processing: 'bg-accent/20 text-accent-foreground',
  Shipped: 'bg-primary/20 text-primary',
  Delivered: 'bg-hot/20 text-hot',
};

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const wishlistProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-[72px]">
        <div className="container py-10">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-8">My Account</h1>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-[240px] shrink-0">
              <div className="glass-card rounded-xl p-4 space-y-1 sticky top-[92px]">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-surface-elevated'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </aside>

            {/* Content */}
            <div className="flex-1">
              {activeTab === 'profile' && (
                <div className="glass-card rounded-xl p-8">
                  <h2 className="font-heading font-semibold text-xl text-foreground mb-6">Profile Information</h2>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center font-display text-3xl font-bold text-foreground">
                        S
                      </div>
                      <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-foreground">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">SakaGamer</h3>
                      <p className="text-sm text-muted-foreground">gamer@sakagears.com</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Full Name</label>
                      <input defaultValue="Saka Gamer" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Username</label>
                      <input defaultValue="sakagamer" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Email</label>
                      <input defaultValue="gamer@sakagears.com" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Phone</label>
                      <input placeholder="+1 (555) 000-0000" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                  </div>
                  <button className="btn-primary-gaming px-8 py-3 rounded-lg font-heading font-semibold mt-6">Save Changes</button>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="space-y-4">
                  {mockOrders.map(order => (
                    <div key={order.id} className="card-gaming p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <span className="font-mono-price text-sm text-foreground">{order.id}</span>
                        <p className="text-xs text-muted-foreground mt-1">{order.date} · {order.items} item{order.items > 1 ? 's' : ''}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-heading font-medium ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                        <span className="font-mono-price font-semibold text-hot">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              )}

              {activeTab === 'addresses' && (
                <div className="glass-card rounded-xl p-8">
                  <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Saved Addresses</h2>
                  <p className="text-muted-foreground text-sm">No addresses saved yet.</p>
                  <button className="btn-outline-gaming px-6 py-3 rounded-lg font-heading mt-4">Add Address</button>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="glass-card rounded-xl p-8">
                  <h2 className="font-heading font-semibold text-xl text-foreground mb-6">Security Settings</h2>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Current Password</label>
                      <input type="password" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">New Password</label>
                      <input type="password" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Confirm New Password</label>
                      <input type="password" className="w-full input-gaming px-4 py-3 rounded-lg" />
                    </div>
                    <button className="btn-primary-gaming px-8 py-3 rounded-lg font-heading font-semibold">Update Password</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Account;
