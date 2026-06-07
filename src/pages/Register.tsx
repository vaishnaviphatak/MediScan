import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Activity, Eye, EyeOff, Lock, Mail, User, Phone, Building2, Stethoscope, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Role = 'doctor' | 'patient' | 'staff';

const roles: { value: Role; label: string; icon: React.ElementType; desc: string; color: string }[] = [
  { value: 'doctor', label: 'Doctor', icon: Stethoscope, desc: 'Medical professional', color: 'border-primary bg-primary/5 text-primary' },
  { value: 'patient', label: 'Patient', icon: Heart, desc: 'Healthcare recipient', color: 'border-teal bg-teal/5 text-teal' },
  { value: 'staff', label: 'Staff', icon: Users, desc: 'Medical staff member', color: 'border-indigo-500 bg-indigo-50 text-indigo-600' },
];

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') as Role) || 'patient';
  const [selectedRole, setSelectedRole] = useState<Role>(initialRole);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    department: '',
    specialization: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast({ title: 'Password Mismatch', description: 'Passwords do not match.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          full_name: formData.fullName,
          role: selectedRole,
        },
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      const message = /failed to fetch/i.test(error.message)
        ? 'Unable to reach Supabase. Check VITE_SUPABASE_URL in your .env and verify the project URL is valid.'
        : error.message;
      toast({ title: 'Registration Failed', description: message, variant: 'destructive' });
    } else if (data.user) {
      // Update phone/dept/spec if provided
      if (formData.phone || formData.department || formData.specialization) {
        await (supabase as any).from('profiles').update({
          phone: formData.phone || null,
          department: formData.department || null,
          specialization: formData.specialization || null,
        }).eq('id', data.user.id);
      }
      toast({ title: 'Account Created!', description: 'Welcome to MediScan AI.' });
      navigate(`/${selectedRole}-dashboard`);
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-2/5 gradient-hero flex-col justify-between p-12">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/20">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-primary-foreground">MediScan AI</span>
        </div>
        <div>
          <h2 className="font-display text-4xl font-bold text-primary-foreground leading-tight">
            Join the Future<br />of Healthcare
          </h2>
          <p className="mt-4 text-primary-foreground/75 text-base max-w-sm">
            Create your account and access AI-powered medical report analysis, real-time alerts, and seamless patient management.
          </p>
          <div className="mt-8 space-y-3">
            {['Automated OCR report extraction', 'ML-powered anomaly detection', 'Real-time critical value alerts', 'Role-based secure access'].map(item => (
              <div key={item} className="flex items-center gap-3 text-primary-foreground/90">
                <div className="h-1.5 w-1.5 rounded-full bg-teal-light" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-primary-foreground/50 text-sm">© 2024 MediScan AI</p>
      </div>

      {/* Right Panel */}
      <div className="flex w-full items-start justify-center overflow-y-auto px-6 py-12 lg:w-3/5">
        <div className="w-full max-w-lg">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-hero">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">MediScan AI</span>
          </div>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground">Create your account</h1>
            <p className="mt-2 text-muted-foreground">Select your role and fill in your details</p>
          </div>

          {/* Role selector */}
          <div className="mb-6">
            <Label className="mb-3 block font-semibold text-foreground">Select Your Role *</Label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-200',
                    selectedRole === role.value
                      ? role.color + ' shadow-md'
                      : 'border-border bg-card text-muted-foreground hover:border-border/80'
                  )}
                >
                  <role.icon className="h-6 w-6" />
                  <span className="font-semibold text-sm">{role.label}</span>
                  <span className="text-xs text-center opacity-70">{role.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="font-medium">Full Name *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="fullName" name="fullName" placeholder="Dr. John Smith" className="pl-10" value={formData.fullName} onChange={handleChange} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="font-medium">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="phone" name="phone" placeholder="+1 234 567 8900" className="pl-10" value={formData.phone} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="font-medium">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" name="email" type="email" placeholder="doctor@hospital.com" className="pl-10" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            {(selectedRole === 'doctor' || selectedRole === 'staff') && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="department" className="font-medium">Department</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="department" name="department" placeholder="Cardiology" className="pl-10" value={formData.department} onChange={handleChange} />
                  </div>
                </div>
                {selectedRole === 'doctor' && (
                  <div className="space-y-2">
                    <Label htmlFor="specialization" className="font-medium">Specialization</Label>
                    <div className="relative">
                      <Stethoscope className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="specialization" name="specialization" placeholder="Cardiologist" className="pl-10" value={formData.specialization} onChange={handleChange} />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="password" className="font-medium">Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="pl-10 pr-10" value={formData.password} onChange={handleChange} required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="font-medium">Confirm Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" className="pl-10" value={formData.confirmPassword} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full gradient-hero text-primary-foreground border-0 mt-2" disabled={loading}>
              {loading ? 'Creating Account...' : `Create ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Account`}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-teal hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
