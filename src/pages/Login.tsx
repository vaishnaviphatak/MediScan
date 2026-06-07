import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const message = /failed to fetch/i.test(error.message)
        ? 'Unable to reach Supabase. Check VITE_SUPABASE_URL in your .env and verify the project URL is valid.'
        : error.message;
      toast({ title: 'Login Failed', description: message, variant: 'destructive' });
    } else {
      // Get profile to redirect to correct dashboard
      const { data: profile } = await (supabase as any).from('profiles').select('role').eq('id', (await supabase.auth.getUser()).data.user?.id).single();
      const role = profile?.role || 'patient';
      navigate(`/${role}-dashboard`);
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero flex-col justify-between p-12">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/20">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-primary-foreground">MediScan AI</span>
        </div>
        <div>
          <h2 className="font-display text-4xl font-bold text-primary-foreground leading-tight">
            Smarter Healthcare<br />Starts Here
          </h2>
          <p className="mt-4 text-primary-foreground/75 text-lg max-w-md">
            Sign in to access your personalized medical dashboard and AI-powered report analysis.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { v: '98%', l: 'Analysis Accuracy' },
              { v: '<2s', l: 'Processing Speed' },
              { v: '24/7', l: 'System Availability' },
              { v: 'HIPAA', l: 'Compliant' },
            ].map(item => (
              <div key={item.l} className="rounded-xl bg-primary-foreground/10 p-4 backdrop-blur-sm">
                <div className="font-display text-2xl font-bold text-primary-foreground">{item.v}</div>
                <div className="text-sm text-primary-foreground/70">{item.l}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-primary-foreground/50 text-sm">© 2024 MediScan AI</p>
      </div>

      {/* Right Panel */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-hero">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">MediScan AI</span>
          </div>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground">Welcome back</h1>
            <p className="mt-2 text-muted-foreground">Sign in to your healthcare portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-medium">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="doctor@hospital.com"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="pl-10 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full gradient-hero text-primary-foreground border-0" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-teal hover:underline">
              Create account
            </Link>
          </p>

          <div className="mt-8 rounded-xl border border-border bg-muted/30 p-4">
            <p className="text-xs font-semibold text-muted-foreground mb-2">TEST CREDENTIALS</p>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>Use one of these seeded demo accounts or register a new user.</p>
              <p>Doctor: doctor@hospital.com / Password123!</p>
              <p>Patient: patient@health.com / Password123!</p>
              <p>Staff: staff@hospital.com / Password123!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
