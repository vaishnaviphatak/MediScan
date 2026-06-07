import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';
import ReportCard from '@/components/ReportCard';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation, Link } from 'react-router-dom';
import {
  Users, FileText, AlertTriangle, Activity, Stethoscope, Calendar, Bell, ClipboardList, BarChart2,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const navItems = [
  { icon: Activity, label: 'Overview', href: '/doctor-dashboard' },
  { icon: Users, label: 'My Patients', href: '/doctor-dashboard/patients' },
  { icon: FileText, label: 'Reports', href: '/doctor-dashboard/reports' },
  { icon: AlertTriangle, label: 'Critical Alerts', href: '/doctor-dashboard/alerts' },
  { icon: Calendar, label: 'Appointments', href: '/doctor-dashboard/appointments' },
  { icon: BarChart2, label: 'Analytics', href: '/doctor-dashboard/analytics' },
];

const weeklyData = [
  { day: 'Mon', reports: 12, critical: 2 },
  { day: 'Tue', reports: 18, critical: 3 },
  { day: 'Wed', reports: 15, critical: 1 },
  { day: 'Thu', reports: 22, critical: 4 },
  { day: 'Fri', reports: 19, critical: 2 },
  { day: 'Sat', reports: 8, critical: 1 },
  { day: 'Sun', reports: 5, critical: 0 },
];

const mockReports = [
  {
    patientName: 'Sarah Johnson',
    reportType: 'Complete Blood Count',
    date: 'Today, 09:15 AM',
    status: 'critical' as const,
    values: [
      { name: 'Hemoglobin', value: '7.2', unit: 'g/dL', referenceRange: '12.0–16.0', status: 'critical' as const },
      { name: 'WBC', value: '11.8', unit: 'K/μL', referenceRange: '4.5–11.0', status: 'warning' as const },
      { name: 'Platelets', value: '195', unit: 'K/μL', referenceRange: '150–400', status: 'normal' as const },
    ],
  },
  {
    patientName: 'Michael Chen',
    reportType: 'Metabolic Panel',
    date: 'Today, 11:30 AM',
    status: 'warning' as const,
    values: [
      { name: 'Glucose', value: '142', unit: 'mg/dL', referenceRange: '70–99', status: 'warning' as const },
      { name: 'Creatinine', value: '1.1', unit: 'mg/dL', referenceRange: '0.7–1.2', status: 'normal' as const },
      { name: 'Potassium', value: '4.2', unit: 'mEq/L', referenceRange: '3.5–5.1', status: 'normal' as const },
    ],
  },
  {
    patientName: 'Emma Rodriguez',
    reportType: 'Lipid Panel',
    date: 'Yesterday, 02:45 PM',
    status: 'normal' as const,
    values: [
      { name: 'Total Cholesterol', value: '185', unit: 'mg/dL', referenceRange: '<200', status: 'normal' as const },
      { name: 'HDL', value: '62', unit: 'mg/dL', referenceRange: '>40', status: 'normal' as const },
      { name: 'LDL', value: '108', unit: 'mg/dL', referenceRange: '<130', status: 'normal' as const },
    ],
  },
];

const recentPatients = [
  { name: 'Sarah Johnson', id: 'PT-001', condition: 'Anemia', status: 'critical' },
  { name: 'Michael Chen', id: 'PT-002', condition: 'Diabetes Type 2', status: 'warning' },
  { name: 'Emma Rodriguez', id: 'PT-003', condition: 'Hyperlipidemia', status: 'normal' },
  { name: 'James Wilson', id: 'PT-004', condition: 'Hypertension', status: 'warning' },
  { name: 'Lisa Park', id: 'PT-005', condition: 'Thyroid Disorder', status: 'normal' },
];

const statusDot: Record<string, string> = {
  critical: 'bg-status-critical',
  warning: 'bg-status-warning',
  normal: 'bg-status-normal',
};

export default function DoctorDashboard() {
  const { profile } = useAuth();
  const location = useLocation();
  const currentPath = location.pathname;

  const renderContent = () => {
    if (currentPath.endsWith('/patients')) {
      return (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-foreground">My Patients</h2>
            <div className="relative w-full sm:w-64">
              <input 
                type="text" 
                placeholder="Search patients..." 
                className="w-full rounded-lg border border-border bg-card px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
              />
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden card-shadow overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-xs font-semibold text-muted-foreground uppercase">
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Patient ID</th>
                  <th className="p-4">Condition</th>
                  <th className="p-4">Last Visit</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {[
                  { name: 'Sarah Johnson', id: 'PT-001', condition: 'Anemia', date: 'Today', status: 'critical' },
                  { name: 'Michael Chen', id: 'PT-002', condition: 'Diabetes Type 2', date: 'Today', status: 'warning' },
                  { name: 'Emma Rodriguez', id: 'PT-003', condition: 'Hyperlipidemia', date: 'Yesterday', status: 'normal' },
                  { name: 'James Wilson', id: 'PT-004', condition: 'Hypertension', date: '2 days ago', status: 'warning' },
                  { name: 'Lisa Park', id: 'PT-005', condition: 'Thyroid Disorder', date: '3 days ago', status: 'normal' },
                  { name: 'Robert Davis', id: 'PT-006', condition: 'Hypokalemia', date: '4 days ago', status: 'critical' },
                  { name: 'Emily Chen', id: 'PT-007', condition: 'Routine Checkup', date: '5 days ago', status: 'normal' },
                ].map(p => (
                  <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                    <td className="p-4 font-semibold text-foreground">{p.name}</td>
                    <td className="p-4 text-muted-foreground">{p.id}</td>
                    <td className="p-4 text-foreground">{p.condition}</td>
                    <td className="p-4 text-muted-foreground">{p.date}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider ${
                        p.status === 'critical' ? 'bg-status-critical-bg text-status-critical' :
                        p.status === 'warning' ? 'bg-status-warning-bg text-status-warning' :
                        'bg-status-normal-bg text-status-normal'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-xs font-semibold text-teal hover:underline mr-4">View OCR Reports</button>
                      <button className="text-xs font-semibold text-primary hover:underline">Add Note</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/reports')) {
      return (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-foreground">AI-Analyzed Medical Reports</h2>
            <div className="flex gap-2">
              <button className="rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold bg-primary text-primary-foreground">All Reports</button>
              <button className="rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold bg-card text-status-critical hover:bg-muted border-status-critical/10">Critical Alerts</button>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {mockReports.map((report) => (
              <ReportCard key={report.patientName} {...report} doctor={profile?.full_name || undefined} />
            ))}
            <ReportCard 
              patientName="Robert Davis"
              reportType="Basic Metabolic Panel"
              date="2 days ago"
              status="critical"
              doctor={profile?.full_name || undefined}
              values={[
                { name: 'Potassium', value: '2.8', unit: 'mEq/L', referenceRange: '3.5–5.1', status: 'critical' },
                { name: 'Sodium', value: '138', unit: 'mEq/L', referenceRange: '136–145', status: 'normal' },
                { name: 'BUN', value: '18', unit: 'mg/dL', referenceRange: '7–20', status: 'normal' }
              ]}
            />
            <ReportCard 
              patientName="James Wilson"
              reportType="Lipid Panel"
              date="3 days ago"
              status="warning"
              doctor={profile?.full_name || undefined}
              values={[
                { name: 'Triglycerides', value: '188', unit: 'mg/dL', referenceRange: '<150', status: 'warning' },
                { name: 'LDL Cholesterol', value: '145', unit: 'mg/dL', referenceRange: '<100', status: 'warning' }
              ]}
            />
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/alerts')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Critical Medical Alerts</h2>
          <div className="space-y-3">
            {[
              { patient: 'Sarah Johnson', parameter: 'Hemoglobin 7.2 g/dL', desc: 'Severe anemia detected. Reference range is 12.0–16.0 g/dL. Action required.', time: '10 min ago', status: 'critical' },
              { patient: 'Robert Davis', parameter: 'Potassium 2.8 mEq/L', desc: 'Critical hypokalemia. Risks cardiac arrhythmia. Repeat lab requested.', time: '1 hour ago', status: 'critical' },
              { patient: 'Michael Chen', parameter: 'Glucose 142 mg/dL', desc: 'Mild hyperglycemia. Patient scheduled for HbA1c screening next week.', time: '2 hours ago', status: 'warning' },
            ].map((alert, i) => (
              <div key={i} className={`flex items-start gap-4 rounded-xl border p-5 card-shadow ${
                alert.status === 'critical' ? 'border-status-critical/30 bg-status-critical-bg/5' : 'border-status-warning/30 bg-status-warning-bg/5'
              }`}>
                <div className={`mt-1 flex h-8 w-8 items-center justify-center rounded-lg flex-shrink-0 ${
                  alert.status === 'critical' ? 'bg-status-critical text-white' : 'bg-status-warning text-white'
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground text-base">{alert.patient}</h3>
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                  </div>
                  <p className={`text-sm font-bold mt-1 ${alert.status === 'critical' ? 'text-status-critical' : 'text-status-warning'}`}>{alert.parameter}</p>
                  <p className="text-sm text-muted-foreground mt-1.5">{alert.desc}</p>
                  <div className="flex gap-2 mt-4">
                    <button className="rounded-lg bg-primary text-primary-foreground px-3.5 py-1.5 text-xs font-semibold hover:bg-primary/95 border-0">Acknowledge Alert</button>
                    <button className="rounded-lg border border-border bg-card text-foreground px-3.5 py-1.5 text-xs font-semibold hover:bg-muted">Contact Patient</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/appointments')) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-foreground">Appointments</h2>
            <button className="rounded-lg bg-primary text-primary-foreground px-3.5 py-2 text-xs font-semibold hover:bg-primary/95 border-0">Schedule New</button>
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden card-shadow">
            <div className="p-4 border-b border-border bg-muted/20 font-semibold text-foreground">Today's Schedule</div>
            <div className="divide-y divide-border">
              {[
                { time: '09:15 AM', patient: 'Sarah Johnson', reason: 'Review Complete Blood Count results', type: 'In-Person', status: 'confirmed' },
                { time: '11:30 AM', patient: 'Michael Chen', reason: 'Diabetes management checkup', type: 'Telehealth', status: 'confirmed' },
                { time: '02:00 PM', patient: 'James Wilson', reason: 'Lipid panel follow-up', type: 'In-Person', status: 'pending' },
                { time: '03:45 PM', patient: 'Lisa Park', reason: 'Thyroid dosage adjustment', type: 'Telehealth', status: 'confirmed' }
              ].map((apt, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 hover:bg-muted/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-semibold text-primary">{apt.time}</div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{apt.patient}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{apt.reason} · <span className="font-medium">{apt.type}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium uppercase ${
                      apt.status === 'confirmed' ? 'bg-status-normal-bg text-status-normal' : 'bg-status-warning-bg text-status-warning'
                    }`}>{apt.status}</span>
                    <button className="rounded border border-border bg-card px-2.5 py-1 text-xs font-medium hover:bg-muted">Start Session</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/analytics')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Analytics & Insight</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Reports Processed</p>
              <h3 className="font-display text-3xl font-bold text-foreground mt-2">1,248</h3>
              <p className="text-xs text-status-normal mt-1.5 font-semibold">↑ +14.2% from last month</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AI Model Accuracy</p>
              <h3 className="font-display text-3xl font-bold text-foreground mt-2">97.8%</h3>
              <p className="text-xs text-muted-foreground mt-1.5">Based on double-blind review</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avg Processing Time</p>
              <h3 className="font-display text-3xl font-bold text-foreground mt-2">1.8s</h3>
              <p className="text-xs text-status-normal mt-1.5 font-semibold">↓ -0.4s improvement</p>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 card-shadow">
            <h3 className="font-display font-semibold text-foreground mb-4">AI Scan Throughput Weekly Volume</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(213 20% 92%)" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="reports" stroke="hsl(210 78% 22%)" fill="hsl(210 78% 22% / 0.15)" name="Processed Scans" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      );
    }

    // Default Overview View
    return (
      <>
        {/* Welcome */}
        <div className="rounded-xl gradient-card p-6 text-primary-foreground elevated-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold">Good morning, Dr. {profile?.full_name?.split(' ').slice(-1)[0] || 'Doctor'} 👋</h2>
              <p className="mt-1 text-primary-foreground/75">You have 3 critical alerts and 8 pending reports to review.</p>
            </div>
            <div className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10">
              <Stethoscope className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Patients" value="48" subtitle="3 new today" icon={Users} trend="up" trendValue="+6.25%" />
          <StatCard title="Reports Today" value="23" subtitle="8 pending review" icon={FileText} trend="up" trendValue="+15%" />
          <StatCard title="Critical Alerts" value="3" subtitle="Immediate action needed" icon={AlertTriangle} variant="critical" />
          <StatCard title="Analysis Accuracy" value="97.8%" subtitle="ML model confidence" icon={Activity} trend="up" trendValue="+0.3%" variant="primary" />
        </div>

        {/* Chart + Patients */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Chart */}
          <div className="lg:col-span-3 rounded-xl border border-border bg-card p-5 card-shadow">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-foreground">Weekly Report Activity</h3>
              <span className="text-xs text-muted-foreground">Last 7 days</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(210 78% 22%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(210 78% 22%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(0 84% 58%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(0 84% 58%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(213 20% 92%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="reports" stroke="hsl(210 78% 22%)" fill="url(#colorReports)" name="Reports" />
                <Area type="monotone" dataKey="critical" stroke="hsl(0 84% 58%)" fill="url(#colorCritical)" name="Critical" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Patient List */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">Recent Patients</h3>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="space-y-3">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full gradient-hero text-xs font-bold text-primary-foreground">
                    {patient.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">{patient.id} · {patient.condition}</p>
                  </div>
                  <div className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${statusDot[patient.status]} ${patient.status === 'critical' ? 'animate-pulse' : ''}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reports */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold text-foreground">Recent AI-Analyzed Reports</h3>
            <Link to="/doctor-dashboard/reports" className="text-sm font-medium text-teal hover:underline">View All</Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {mockReports.map((report) => (
              <ReportCard key={report.patientName} {...report} />
            ))}
          </div>
        </div>
      </>
    );
  };

  return (
    <DashboardLayout navItems={navItems} title="Doctor" roleColor="bg-primary/20 text-primary">
      <div className="space-y-6">
        {renderContent()}
      </div>
    </DashboardLayout>
  );
}
