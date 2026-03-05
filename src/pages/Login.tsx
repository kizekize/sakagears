import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Navbar from '@/components/Navbar';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Navbar />
      {/* Background orbs */}
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-secondary/20 blur-[150px] animate-orb-move" />
      <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] rounded-full bg-accent/15 blur-[120px] animate-orb-move" style={{ animationDelay: '-7s' }} />

      <div className="min-h-screen flex items-center justify-center px-4 pt-[72px]">
        <div className="glass-card rounded-2xl p-8 w-full max-w-md animate-fade-in">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center font-display font-bold text-3xl text-foreground mx-auto mb-4 animate-glow-pulse">
              S
            </div>
            <h1 className="font-display font-bold text-2xl text-foreground">Welcome Back</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your SakaGears account</p>
          </div>

          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Email</label>
              <input type="email" placeholder="you@example.com" className="w-full input-gaming px-4 py-3 rounded-lg" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="w-full input-gaming px-4 py-3 rounded-lg pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full btn-primary-gaming py-3 rounded-lg font-heading font-semibold text-lg">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-primary/10" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="flex-1 h-px bg-primary/10" />
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-outline-gaming py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
              Google
            </button>
            <button className="btn-outline-gaming py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
              Discord
            </button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-hot hover:underline font-medium">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
