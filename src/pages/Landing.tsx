import heroMedical from '@/assets/hero-medical.jpg';
import { Link } from 'react-router-dom';
import { Activity, Brain, FileText, Shield, Stethoscope, Users, ChevronRight, Heart, Microscope, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { icon: FileText, title: 'Smart Report Analysis', desc: 'AI-powered OCR extracts and analyzes medical reports automatically' },
  { icon: Brain, title: 'ML Anomaly Detection', desc: 'Machine learning algorithms detect abnormal values in real-time' },
  { icon: Zap, title: 'Instant Alerts', desc: 'Critical value notifications sent immediately to care teams' },
  { icon: Stethoscope, title: 'Doctor Dashboard', desc: 'Comprehensive view of all patients and their report statuses' },
  { icon: Users, title: 'Staff Management', desc: 'Streamlined workflows for medical staff and administration' },
  { icon: Shield, title: 'Secure & Compliant', desc: 'HIPAA-compliant data storage with end-to-end encryption' },
];

const stats = [
  { value: '98%', label: 'Accuracy Rate' },
  { value: '<2s', label: 'Analysis Time' },
  { value: '10K+', label: 'Reports Processed' },
  { value: '500+', label: 'Healthcare Providers' },
];

const roles = [
  {
    icon: Stethoscope,
    title: 'Doctor',
    desc: 'Manage patients, review AI-analyzed reports, and make faster clinical decisions.',
    color: 'from-primary to-blue-700',
    link: '/register',
  },
  {
    icon: Heart,
    title: 'Patient',
    desc: 'Track your health records, view report results, and communicate with your care team.',
    color: 'from-teal to-emerald-600',
    link: '/register',
  },
  {
    icon: Users,
    title: 'Staff',
    desc: 'Coordinate patient intake, manage reports, and support clinical operations.',
    color: 'from-indigo-600 to-primary',
    link: '/register',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-card/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-hero">
              <Activity className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">MediScan AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button size="sm" className="gradient-hero text-primary-foreground border-0">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img src={heroMedical} alt="Healthcare" className="h-full w-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80" />
        </div>
        <div className="container relative z-10 py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5">
              <Microscope className="h-3.5 w-3.5 text-teal" />
              <span className="font-medium text-sm text-teal">AI-Powered Healthcare Analytics</span>
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground lg:text-6xl">
              Intelligent Medical{' '}
              <span className="bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">
                Report Analysis
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-2xl">
              Automatically extract, analyze, and monitor patient medical reports. Detect abnormal values instantly and empower doctors with faster, more accurate diagnoses.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register">
                <Button size="lg" className="gradient-hero text-primary-foreground border-0 elevated-shadow">
                  Start Free Today <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign In to Dashboard
                </Button>
              </Link>
            </div>
            {/* Stats */}
            <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="animate-fade-in">
                  <div className="font-display text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="font-display text-4xl font-bold text-foreground">Everything You Need</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete healthcare intelligence platform designed for modern medical facilities.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="group rounded-2xl border border-border bg-card p-6 card-shadow transition-all hover:elevated-shadow hover:-translate-y-1 duration-200">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl gradient-hero">
                  <feature.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portals */}
      <section className="py-24">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="font-display text-4xl font-bold text-foreground">Three Dedicated Portals</h2>
            <p className="mt-4 text-lg text-muted-foreground">Tailored experiences for every member of your healthcare team.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {roles.map((role) => (
              <div key={role.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 text-center card-shadow transition-all hover:elevated-shadow hover:-translate-y-2 duration-300">
                <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${role.color}`}>
                  <role.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">{role.title} Portal</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{role.desc}</p>
                <Link to={`${role.link}?role=${role.title.toLowerCase()}`}>
                  <Button className={`mt-6 w-full bg-gradient-to-r ${role.color} text-primary-foreground border-0`}>
                    Register as {role.title}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-hero">
        <div className="container text-center">
          <h2 className="font-display text-4xl font-bold text-primary-foreground">Ready to Transform Healthcare?</h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-xl mx-auto">
            Join thousands of medical professionals using MediScan AI for faster, smarter patient care.
          </p>
          <Link to="/register">
            <Button size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90 elevated-shadow">
              Get Started for Free <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-teal" />
            <span className="font-display font-semibold text-foreground">MediScan AI</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 MediScan AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
