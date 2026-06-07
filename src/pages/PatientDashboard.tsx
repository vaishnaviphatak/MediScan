import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';
import ReportCard from '@/components/ReportCard';
import { useAuth } from '@/contexts/AuthContext';
import {
  Activity, FileText, Calendar, Heart, Bell, Clock, Download, TrendingUp, Upload, CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts';

const navItems = [
  { icon: Activity, label: 'My Health', href: '/patient-dashboard' },
  { icon: FileText, label: 'My Reports', href: '/patient-dashboard/reports' },
  { icon: Heart, label: 'Vitals', href: '/patient-dashboard/vitals' },
  { icon: Calendar, label: 'Appointments', href: '/patient-dashboard/appointments' },
  { icon: Bell, label: 'Notifications', href: '/patient-dashboard/notifications' },
  { icon: Upload, label: 'Upload Report', href: '/patient-dashboard/upload' },
];

const healthScore = [
  { name: 'Score', value: 78, fill: 'hsl(174 72% 40%)' },
];

export default function PatientDashboard() {
  const { profile } = useAuth();
  const location = useLocation();
  const currentPath = location.pathname;

  // Local state to make sub-pages interactive
  const [reports, setReports] = useState([
    {
      patientName: 'My Report — CBC',
      reportType: 'Complete Blood Count',
      date: 'March 10, 2024',
      status: 'warning' as const,
      doctor: 'Smith',
      values: [
        { name: 'Hemoglobin', value: '11.2', unit: 'g/dL', referenceRange: '12.0–16.0', status: 'warning' as const },
        { name: 'WBC', value: '7.1', unit: 'K/μL', referenceRange: '4.5–11.0', status: 'normal' as const },
        { name: 'Platelets', value: '220', unit: 'K/μL', referenceRange: '150–400', status: 'normal' as const },
      ],
    },
    {
      patientName: 'My Report — Glucose',
      reportType: 'Blood Glucose Test',
      date: 'March 5, 2024',
      status: 'normal' as const,
      doctor: 'Martinez',
      values: [
        { name: 'Fasting Glucose', value: '88', unit: 'mg/dL', referenceRange: '70–99', status: 'normal' as const },
        { name: 'HbA1c', value: '5.4', unit: '%', referenceRange: '<5.7', status: 'normal' as const },
      ],
    },
  ]);

  const [vitals, setVitals] = useState([
    { label: 'Blood Pressure', value: '118/76', unit: 'mmHg', icon: Heart, status: 'normal', date: 'Today' },
    { label: 'Heart Rate', value: '72', unit: 'bpm', icon: Activity, status: 'normal', date: 'Today' },
    { label: 'Temperature', value: '98.6', unit: '°F', icon: TrendingUp, status: 'normal', date: 'Today' },
    { label: 'Oxygen Sat.', value: '98', unit: '%', icon: Activity, status: 'normal', date: 'Today' },
  ]);

  const [appointments, setAppointments] = useState([
    { doctor: 'Dr. Sarah Smith', specialty: 'Hematology', date: 'March 18, 2024', time: '10:00 AM', status: 'Confirmed' },
    { doctor: 'Dr. John Lee', specialty: 'General Medicine', date: 'March 25, 2024', time: '2:30 PM', status: 'Pending' },
  ]);

  const [newVital, setNewVital] = useState({ label: 'Blood Pressure', value: '' });
  const [newApt, setNewApt] = useState({ doctor: 'Dr. Sarah Smith', specialty: 'Hematology', date: '', time: '' });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'success'>('idle');

  const handleAddVital = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVital.value) return;
    
    let unit = 'bpm';
    let icon = Activity;
    if (newVital.label === 'Blood Pressure') {
      unit = 'mmHg';
      icon = Heart;
    } else if (newVital.label === 'Temperature') {
      unit = '°F';
      icon = TrendingUp;
    } else if (newVital.label === 'Oxygen Sat.') {
      unit = '%';
    }

    setVitals(prev => [
      { label: newVital.label, value: newVital.value, unit, icon, status: 'normal', date: 'Just now' },
      ...prev.filter(v => v.label !== newVital.label)
    ]);
    setNewVital(prev => ({ ...prev, value: '' }));
  };

  const handleBookApt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApt.date || !newApt.time) return;

    setAppointments(prev => [
      ...prev,
      { 
        doctor: newApt.doctor, 
        specialty: newApt.doctor === 'Dr. Sarah Smith' ? 'Hematology' : 'General Medicine', 
        date: newApt.date, 
        time: newApt.time,
        status: 'Pending' 
      }
    ]);
    setNewApt({ doctor: 'Dr. Sarah Smith', specialty: 'Hematology', date: '', time: '' });
  };

  const handleUploadSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadState('uploading');
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadState('success');
          // Add a new mock report
          setReports(prevReports => [
            {
              patientName: 'My Report — BMP (New)',
              reportType: 'Basic Metabolic Panel',
              date: 'Just now',
              status: 'normal' as const,
              doctor: 'Pending Assignment',
              values: [
                { name: 'Sodium', value: '140', unit: 'mEq/L', referenceRange: '136–145', status: 'normal' as const },
                { name: 'Potassium', value: '4.0', unit: 'mEq/L', referenceRange: '3.5–5.1', status: 'normal' as const },
                { name: 'Calcium', value: '9.5', unit: 'mg/dL', referenceRange: '8.5–10.2', status: 'normal' as const },
              ],
            },
            ...prevReports
          ]);
          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  const renderContent = () => {
    if (currentPath.endsWith('/reports')) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-foreground">My Medical Reports</h2>
            <Button size="sm" variant="outline" className="gap-2 border-teal text-teal hover:bg-teal/5">
              <Download className="h-3.5 w-3.5" /> Download All
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {reports.map((report, idx) => (
              <ReportCard key={idx} {...report} />
            ))}
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/vitals')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Vitals Tracking</h2>
          
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Latest Vitals History</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {vitals.map((vital) => (
                  <div key={vital.label} className="flex items-center gap-3 rounded-lg bg-muted/30 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10">
                      <vital.icon className="h-4 w-4 text-teal" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{vital.label}</p>
                      <p className="font-display font-semibold text-foreground">{vital.value} <span className="text-xs font-normal text-muted-foreground">{vital.unit}</span></p>
                    </div>
                    <div className="ml-auto flex flex-col items-end">
                      <span className="text-[10px] text-muted-foreground">{vital.date}</span>
                      <div className="h-2 w-2 rounded-full bg-status-normal mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Log New Vitals</h3>
              <form onSubmit={handleAddVital} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Vital Type</label>
                  <select 
                    value={newVital.label} 
                    onChange={(e) => setNewVital(p => ({ ...p, label: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-teal"
                  >
                    <option value="Blood Pressure">Blood Pressure (mmHg)</option>
                    <option value="Heart Rate">Heart Rate (bpm)</option>
                    <option value="Temperature">Temperature (°F)</option>
                    <option value="Oxygen Sat.">Oxygen Saturation (%)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Value</label>
                  <input 
                    type="text" 
                    placeholder={newVital.label === 'Blood Pressure' ? '120/80' : '72'} 
                    value={newVital.value}
                    onChange={(e) => setNewVital(p => ({ ...p, value: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-teal" 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-teal text-white border-0 hover:bg-teal/90">Add Entry</Button>
              </form>
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/appointments')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">My Appointments</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Upcoming Consultations</h3>
              <div className="space-y-3">
                {appointments.map((apt, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-lg border border-border p-4 hover:bg-muted/10 transition-colors">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full gradient-teal text-xs font-bold text-primary-foreground">
                      {apt.doctor.split(' ')[1]?.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">{apt.doctor}</p>
                      <p className="text-xs text-muted-foreground">{apt.specialty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-foreground">{apt.date}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{apt.time}</p>
                      <span className={`inline-block text-[10px] font-semibold mt-1 px-2 py-0.5 rounded-full ${
                        apt.status === 'Confirmed' ? 'bg-status-normal-bg text-status-normal' : 'bg-status-warning-bg text-status-warning'
                      }`}>{apt.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Request Appointment</h3>
              <form onSubmit={handleBookApt} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Select Doctor</label>
                  <select 
                    value={newApt.doctor} 
                    onChange={(e) => setNewApt(p => ({ ...p, doctor: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-teal"
                  >
                    <option value="Dr. Sarah Smith">Dr. Sarah Smith (Hematology)</option>
                    <option value="Dr. John Lee">Dr. John Lee (General Medicine)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Preferred Date</label>
                  <input 
                    type="date" 
                    value={newApt.date}
                    onChange={(e) => setNewApt(p => ({ ...p, date: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-teal" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Preferred Time</label>
                  <input 
                    type="time" 
                    value={newApt.time}
                    onChange={(e) => setNewApt(p => ({ ...p, time: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-teal" 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-teal text-white border-0 hover:bg-teal/90">Request Appointment</Button>
              </form>
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/notifications')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Notifications</h2>
          <div className="space-y-3">
            {[
              { title: 'AI Report Analysis Complete', desc: 'Your uploaded Complete Blood Count report has been parsed. 1 warning value was highlighted.', time: '1 hour ago', unread: true },
              { title: 'Appointment Request Received', desc: 'Your request for a consultation with Dr. Sarah Smith on Mar 18 has been submitted for verification.', time: '2 hours ago', unread: false },
              { title: 'Doctor Note Added', desc: 'Dr. Martinez added comments to your Glucose test results.', time: '1 day ago', unread: false }
            ].map((n, idx) => (
              <div key={idx} className={`flex items-start gap-4 rounded-xl border p-4 card-shadow bg-card hover:bg-muted/10 transition-colors ${
                n.unread ? 'border-teal/30 bg-teal/5' : 'border-border'
              }`}>
                <div className={`mt-1 flex h-8 w-8 items-center justify-center rounded-lg flex-shrink-0 bg-teal/10 text-teal`}>
                  <Bell className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground text-sm">{n.title}</h3>
                    <span className="text-xs text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{n.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/upload')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Upload Medical Scan</h2>
          <div className="max-w-xl mx-auto rounded-xl border border-border bg-card p-6 card-shadow text-center">
            <h3 className="font-display font-semibold text-foreground mb-1">OCR Report Extraction</h3>
            <p className="text-xs text-muted-foreground mb-6">Drop your PDF reports, lab results, or scans to parse automatically with AI.</p>
            
            {uploadState === 'idle' && (
              <form onSubmit={handleUploadSimulate} className="space-y-6">
                <div className="border-2 border-dashed border-teal/20 rounded-xl p-8 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer flex flex-col items-center">
                  <Upload className="h-10 w-10 text-teal mb-3" />
                  <span className="text-sm font-medium text-foreground">Drag & drop your file here, or browse</span>
                  <span className="text-xs text-muted-foreground mt-1">Supports PDF, JPG, PNG up to 10MB</span>
                </div>
                <Button type="submit" className="w-full bg-teal text-white border-0 hover:bg-teal/90">Simulate Upload & AI OCR Scan</Button>
              </form>
            )}

            {uploadState === 'uploading' && (
              <div className="py-12 space-y-4">
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-teal transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                </div>
                <p className="text-sm font-semibold text-foreground">Extracting text and scanning values via AI ({uploadProgress}%)</p>
                <p className="text-xs text-muted-foreground">Running OCR extraction models...</p>
              </div>
            )}

            {uploadState === 'success' && (
              <div className="py-12 space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-status-normal-bg text-status-normal">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h4 className="font-semibold text-foreground">Analysis Complete!</h4>
                <p className="text-xs text-muted-foreground px-4">Your report has been successfully converted. A new report card has been added to <b>My Reports</b>.</p>
                <div className="flex gap-2 justify-center pt-4">
                  <Button onClick={() => setUploadState('idle')} size="sm" variant="outline">Upload Another</Button>
                  <Link to="/patient-dashboard/reports">
                    <Button size="sm" className="bg-teal text-white border-0 hover:bg-teal/90">View Reports</Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Default Overview Dashboard view
    return (
      <>
        {/* Welcome */}
        <div className="rounded-xl bg-gradient-to-br from-teal to-emerald-600 p-6 text-primary-foreground elevated-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold">Hello, {profile?.full_name?.split(' ')[0] || 'Patient'} 👋</h2>
              <p className="mt-1 text-primary-foreground/80">Your health is our priority. Here's your latest health summary.</p>
            </div>
            <div className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/15">
              <Heart className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Reports" value={reports.length.toString()} subtitle="New files active" icon={FileText} />
          <StatCard title="Pending Review" value="1" subtitle="Awaiting doctor" icon={Clock} variant="warning" />
          <StatCard title="Next Appointment" value="Mar 18" subtitle="Dr. Smith" icon={Calendar} />
          <StatCard title="Health Score" value="78/100" subtitle="Good condition" icon={Heart} variant="primary" />
        </div>

        {/* Health Score + Vitals */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Radial Chart */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow flex flex-col items-center">
            <h3 className="font-display font-semibold text-foreground mb-2 self-start">Overall Health Score</h3>
            <p className="text-xs text-muted-foreground mb-4 self-start">Based on your latest reports</p>
            <div className="relative">
              <ResponsiveContainer width={160} height={160}>
                <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="100%" data={healthScore} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold text-foreground">78</span>
                <span className="text-xs text-muted-foreground">/ 100</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 w-full">
              {[{ l: 'Normal', v: '9', c: 'text-status-normal' }, { l: 'Warnings', v: '2', c: 'text-status-warning' }, { l: 'Critical', v: '1', c: 'text-status-critical' }].map(i => (
                <div key={i.l} className="text-center rounded-lg bg-muted/50 p-2">
                  <div className={`font-bold text-lg ${i.c}`}>{i.v}</div>
                  <div className="text-xs text-muted-foreground">{i.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Vitals + Appointments */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground">Latest Vitals</h3>
                <Link to="/patient-dashboard/vitals" className="text-xs font-semibold text-teal hover:underline">Log Vitals</Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {vitals.map((vital) => (
                  <div key={vital.label} className="flex items-center gap-3 rounded-lg bg-muted/30 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10">
                      <vital.icon className="h-4 w-4 text-teal" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{vital.label}</p>
                      <p className="font-display font-semibold text-foreground">{vital.value} <span className="text-xs font-normal text-muted-foreground">{vital.unit}</span></p>
                    </div>
                    <div className="ml-auto h-2 w-2 rounded-full bg-status-normal" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground">Upcoming Appointments</h3>
                <Link to="/patient-dashboard/appointments" className="text-xs font-semibold text-teal hover:underline">Schedule</Link>
              </div>
              <div className="space-y-3">
                {appointments.map((apt, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-lg border border-border p-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full gradient-teal text-xs font-bold text-primary-foreground">
                      {apt.doctor.split(' ')[1]?.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">{apt.doctor}</p>
                      <p className="text-xs text-muted-foreground">{apt.specialty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-foreground">{apt.date}</p>
                      <p className="text-xs text-muted-foreground">{apt.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reports */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold text-foreground">My Medical Reports</h3>
            <Link to="/patient-dashboard/reports" className="text-sm font-medium text-teal hover:underline">View All</Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {reports.slice(0, 2).map((report, idx) => (
              <ReportCard key={idx} {...report} />
            ))}
          </div>
        </div>
      </>
    );
  };

  return (
    <DashboardLayout navItems={navItems} title="Patient" roleColor="bg-teal/20 text-teal">
      <div className="space-y-6">
        {renderContent()}
      </div>
    </DashboardLayout>
  );
}
