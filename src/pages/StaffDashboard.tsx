import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';
import { useAuth } from '@/contexts/AuthContext';
import {
  Users, FileText, AlertTriangle, Activity, Calendar, Settings, Upload, CheckSquare, Clock, ClipboardList, CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Activity, label: 'Overview', href: '/staff-dashboard' },
  { icon: Users, label: 'All Patients', href: '/staff-dashboard/patients' },
  { icon: FileText, label: 'Manage Reports', href: '/staff-dashboard/reports' },
  { icon: Upload, label: 'Upload Reports', href: '/staff-dashboard/upload' },
  { icon: AlertTriangle, label: 'Alerts', href: '/staff-dashboard/alerts' },
  { icon: Calendar, label: 'Scheduling', href: '/staff-dashboard/schedule' },
  { icon: Settings, label: 'Settings', href: '/staff-dashboard/settings' },
];

const departmentData = [
  { dept: 'Cardio', reports: 28, critical: 4 },
  { dept: 'Neuro', reports: 19, critical: 2 },
  { dept: 'Onco', reports: 35, critical: 7 },
  { dept: 'Ortho', reports: 14, critical: 1 },
  { dept: 'Peds', reports: 22, critical: 3 },
  { dept: 'General', reports: 40, critical: 5 },
];

const activityIcons: Record<string, React.ElementType> = {
  upload: Upload,
  alert: AlertTriangle,
  assign: ClipboardList,
  register: Users,
  analysis: Activity,
  schedule: Calendar,
};

const activityColors: Record<string, string> = {
  upload: 'bg-primary/10 text-primary',
  alert: 'bg-status-critical-bg text-status-critical',
  assign: 'bg-teal/10 text-teal',
  register: 'bg-secondary text-secondary-foreground',
  analysis: 'bg-teal/10 text-teal',
  schedule: 'bg-primary/10 text-primary',
};

const priorityStyles: Record<string, string> = {
  high: 'status-critical text-xs px-2 py-0.5 rounded-full font-semibold',
  medium: 'status-warning text-xs px-2 py-0.5 rounded-full font-semibold',
  low: 'status-normal text-xs px-2 py-0.5 rounded-full font-semibold',
};

export default function StaffDashboard() {
  const { profile } = useAuth();
  const location = useLocation();
  const currentPath = location.pathname;

  // Local state to make sub-pages interactive
  const [patients, setPatients] = useState([
    { name: 'Sarah Johnson', id: 'PT-001', gender: 'Female', age: '34', condition: 'Anemia', date: 'Today' },
    { name: 'Michael Chen', id: 'PT-002', gender: 'Male', age: '45', condition: 'Diabetes Type 2', date: 'Today' },
    { name: 'Emma Rodriguez', id: 'PT-003', gender: 'Female', age: '29', condition: 'Hyperlipidemia', date: 'Yesterday' },
    { name: 'James Wilson', id: 'PT-004', gender: 'Male', age: '52', condition: 'Hypertension', date: '2 days ago' },
    { name: 'Lisa Park', id: 'PT-005', gender: 'Female', age: '41', condition: 'Thyroid Disorder', date: '3 days ago' },
  ]);

  const [reports, setReports] = useState([
    { id: 'REP-742', patient: 'Sarah Johnson', type: 'Complete Blood Count', assignedDoctor: 'Dr. Sarah Smith', status: 'Pending' },
    { id: 'REP-743', patient: 'Michael Chen', type: 'Basic Metabolic Panel', assignedDoctor: 'Unassigned', status: 'Pending' },
    { id: 'REP-744', patient: 'Emma Rodriguez', type: 'Lipid Panel', assignedDoctor: 'Dr. John Lee', status: 'Processed' },
  ]);

  const [alerts, setAlerts] = useState([
    { patient: 'Sarah Johnson', msg: 'Critical Hemoglobin level: 7.2 g/dL', severity: 'High', time: '5 min ago' },
    { patient: 'Robert Davis', msg: 'Critical Potassium level: 2.8 mEq/L', severity: 'High', time: '12 min ago' },
  ]);

  const [activities, setActivities] = useState([
    { action: 'CBC Report Uploaded', patient: 'Sarah Johnson', time: '5 min ago', type: 'upload' },
    { action: 'Critical Alert Sent', patient: 'Robert Davis', time: '12 min ago', type: 'alert' },
    { action: 'Report Assigned to Dr. Smith', patient: 'Emily Chen', time: '28 min ago', type: 'assign' },
    { action: 'Patient Registered', patient: 'Mark Wilson', time: '1 hr ago', type: 'register' },
  ]);

  const [tasks, setTasks] = useState([
    { task: 'Review and assign 5 new reports', priority: 'high', due: 'Today', done: false },
    { task: 'Update patient records — Room 204', priority: 'medium', due: 'Today', done: false },
    { task: 'Coordinate lab tests for 3 patients', priority: 'high', due: 'Today', done: false },
    { task: 'Schedule follow-up appointments', priority: 'low', due: 'Tomorrow', done: false },
  ]);

  const [newPatient, setNewPatient] = useState({ name: '', gender: 'Female', age: '', condition: '' });
  const [newAlert, setNewAlert] = useState({ patient: '', msg: '', severity: 'High' });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'success'>('idle');

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name) return;
    const newId = `PT-${Math.floor(100 + Math.random() * 900)}`;
    setPatients(prev => [
      { name: newPatient.name, id: newId, gender: newPatient.gender, age: newPatient.age, condition: newPatient.condition || 'General Checkup', date: 'Just now' },
      ...prev
    ]);
    setActivities(prev => [
      { action: `Patient Registered (${newPatient.name})`, patient: newPatient.name, time: 'Just now', type: 'register' },
      ...prev
    ]);
    setNewPatient({ name: '', gender: 'Female', age: '', condition: '' });
  };

  const handleAssignDoctor = (repId: string, doctorName: string) => {
    setReports(prev => prev.map(r => r.id === repId ? { ...r, assignedDoctor: doctorName } : r));
    const rep = reports.find(r => r.id === repId);
    setActivities(prev => [
      { action: `Report Assigned to ${doctorName}`, patient: rep?.patient || 'Patient', time: 'Just now', type: 'assign' },
      ...prev
    ]);
  };

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlert.patient || !newAlert.msg) return;

    setAlerts(prev => [{ patient: newAlert.patient, msg: newAlert.msg, severity: newAlert.severity, time: 'Just now' }, ...prev]);
    setActivities(prev => [
      { action: `Critical Alert Sent`, patient: newAlert.patient, time: 'Just now', type: 'alert' },
      ...prev
    ]);
    setNewAlert({ patient: '', msg: '', severity: 'High' });
  };

  const handleToggleTask = (idx: number) => {
    setTasks(prev => prev.map((t, i) => i === idx ? { ...t, done: !t.done } : t));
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
          // Add a new pending report
          setReports(prevReports => [
            {
              id: `REP-${Math.floor(700 + Math.random() * 100)}`,
              patient: 'New Patient Upload',
              type: 'Lab Test Report',
              assignedDoctor: 'Unassigned',
              status: 'Pending'
            },
            ...prevReports
          ]);
          setActivities(prevAct => [
            { action: 'Scan Uploaded', patient: 'New Patient Upload', time: 'Just now', type: 'upload' },
            ...prevAct
          ]);
          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  const renderContent = () => {
    if (currentPath.endsWith('/patients')) {
      return (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">All Registered Patients</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr className="border-b border-border bg-muted/40 text-xs font-semibold text-muted-foreground uppercase">
                      <th className="p-3">Patient Name</th>
                      <th className="p-3">ID</th>
                      <th className="p-3">Age/Gender</th>
                      <th className="p-3">Condition</th>
                      <th className="p-3">Registered</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-sm">
                    {patients.map((p, idx) => (
                      <tr key={idx} className="hover:bg-muted/10">
                        <td className="p-3 font-medium text-foreground">{p.name}</td>
                        <td className="p-3 text-muted-foreground">{p.id}</td>
                        <td className="p-3 text-foreground">{p.age} / {p.gender}</td>
                        <td className="p-3 text-foreground">{p.condition}</td>
                        <td className="p-3 text-muted-foreground">{p.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Register New Patient</h3>
              <form onSubmit={handleRegisterPatient} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Jane Doe" 
                    value={newPatient.name}
                    onChange={(e) => setNewPatient(p => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-indigo-500" 
                    required 
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Age</label>
                    <input 
                      type="number" 
                      placeholder="35" 
                      value={newPatient.age}
                      onChange={(e) => setNewPatient(p => ({ ...p, age: e.target.value }))}
                      className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-indigo-500" 
                      required 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Gender</label>
                    <select 
                      value={newPatient.gender}
                      onChange={(e) => setNewPatient(p => ({ ...p, gender: e.target.value }))}
                      className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-indigo-500"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Primary Diagnosis / Condition</label>
                  <input 
                    type="text" 
                    placeholder="Hypertension" 
                    value={newPatient.condition}
                    onChange={(e) => setNewPatient(p => ({ ...p, condition: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-indigo-500" 
                  />
                </div>
                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white border-0">Add Patient</Button>
              </form>
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/reports')) {
      return (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5 card-shadow">
            <h3 className="font-display font-semibold text-foreground mb-4">Manage & Assign Reports</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-xs font-semibold text-muted-foreground uppercase">
                    <th className="p-3">Report ID</th>
                    <th className="p-3">Patient</th>
                    <th className="p-3">Report Type</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Assigned Doctor</th>
                    <th className="p-3 text-right">Assign Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {reports.map((r, idx) => (
                    <tr key={idx} className="hover:bg-muted/10">
                      <td className="p-3 font-semibold text-indigo-600">{r.id}</td>
                      <td className="p-3 text-foreground">{r.patient}</td>
                      <td className="p-3 text-foreground">{r.type}</td>
                      <td className="p-3">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                          r.status === 'Pending' ? 'bg-status-warning-bg text-status-warning' : 'bg-status-normal-bg text-status-normal'
                        }`}>{r.status}</span>
                      </td>
                      <td className="p-3 text-muted-foreground">{r.assignedDoctor}</td>
                      <td className="p-3 text-right">
                        <select 
                          value={r.assignedDoctor === 'Unassigned' ? '' : r.assignedDoctor}
                          onChange={(e) => handleAssignDoctor(r.id, e.target.value)}
                          className="rounded border border-border p-1 text-xs outline-none bg-card"
                        >
                          <option value="" disabled>Assign Doctor...</option>
                          <option value="Dr. Sarah Smith">Dr. Sarah Smith</option>
                          <option value="Dr. John Lee">Dr. John Lee</option>
                          <option value="Dr. Martinez">Dr. Martinez</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/upload')) {
      return (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Upload Clinical Reports</h2>
          <div className="max-w-xl mx-auto rounded-xl border border-border bg-card p-6 card-shadow text-center">
            <h3 className="font-display font-semibold text-foreground mb-1">Central OCR Processing</h3>
            <p className="text-xs text-muted-foreground mb-6">Scan and ingest medical records into the clinical hub database automatically.</p>
            
            {uploadState === 'idle' && (
              <form onSubmit={handleUploadSimulate} className="space-y-6">
                <div className="border-2 border-dashed border-indigo-300 rounded-xl p-8 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer flex flex-col items-center">
                  <Upload className="h-10 w-10 text-indigo-600 mb-3" />
                  <span className="text-sm font-medium text-foreground">Drag & drop clinical sheets or reports here</span>
                  <span className="text-xs text-muted-foreground mt-1">Supports PDF, JPG, PNG scan files</span>
                </div>
                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white border-0">Simulate Central Ingestion</Button>
              </form>
            )}

            {uploadState === 'uploading' && (
              <div className="py-12 space-y-4">
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                </div>
                <p className="text-sm font-semibold text-foreground">Processing medical scan OCR ({uploadProgress}%)</p>
              </div>
            )}

            {uploadState === 'success' && (
              <div className="py-12 space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-status-normal-bg text-status-normal">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h4 className="font-semibold text-foreground">Ingestion Success!</h4>
                <p className="text-xs text-muted-foreground">The report was uploaded successfully and is listed in the <b>Manage Reports</b> backlog awaiting doctor assignment.</p>
                <div className="flex gap-2 justify-center pt-4">
                  <Button onClick={() => setUploadState('idle')} size="sm" variant="outline">Upload More</Button>
                  <Link to="/staff-dashboard/reports">
                    <Button size="sm" className="bg-indigo-600 text-white border-0 hover:bg-indigo-700">Assign Reports</Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/alerts')) {
      return (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Critical Value Alerts Log</h3>
              <div className="space-y-3">
                {alerts.map((alert, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg border border-status-critical/20 bg-status-critical-bg/5 p-4">
                    <AlertTriangle className="h-5 w-5 text-status-critical mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">{alert.patient}</p>
                      <p className="text-xs text-status-critical font-medium mt-0.5">{alert.msg}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">Broadcasted {alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-4">Broadcast New Alert</h3>
              <form onSubmit={handleAddAlert} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Select Patient</label>
                  <select 
                    value={newAlert.patient}
                    onChange={(e) => setNewAlert(p => ({ ...p, patient: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-indigo-500"
                    required
                  >
                    <option value="" disabled>Select patient...</option>
                    {patients.map((p, idx) => (
                      <option key={idx} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Alert Message / Findings</label>
                  <textarea 
                    placeholder="Critical Hemoglobin value: 7.2 g/dL" 
                    value={newAlert.msg}
                    onChange={(e) => setNewAlert(p => ({ ...p, msg: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus:border-indigo-500 h-20 resize-none" 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-status-critical text-white border-0 hover:bg-status-critical/90">Trigger Alert</Button>
              </form>
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/schedule')) {
      return (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5 card-shadow">
            <h3 className="font-display font-semibold text-foreground mb-4">Clinical Scheduling Dashboard</h3>
            <p className="text-sm text-muted-foreground">Availabilities for today:</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { name: 'Dr. Sarah Smith', specialty: 'Hematology', status: 'Available', slots: '4 slots free' },
                { name: 'Dr. John Lee', specialty: 'General Medicine', status: 'In Consultation', slots: 'Fully booked' },
                { name: 'Dr. Martinez', specialty: 'Endocrinology', status: 'Available', slots: '2 slots free' }
              ].map((doc, idx) => (
                <div key={idx} className="rounded-lg border border-border p-4 hover:bg-muted/10 transition-colors">
                  <h4 className="font-semibold text-foreground text-sm">{doc.name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{doc.specialty}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      doc.status === 'Available' ? 'bg-status-normal-bg text-status-normal' : 'bg-status-warning-bg text-status-warning'
                    }`}>{doc.status}</span>
                    <span className="text-xs text-muted-foreground">{doc.slots}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (currentPath.endsWith('/settings')) {
      return (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5 card-shadow max-w-lg">
            <h3 className="font-display font-semibold text-foreground mb-4">Staff Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div>
                  <h4 className="text-sm font-medium text-foreground">Local Mock Mode</h4>
                  <p className="text-xs text-muted-foreground">Toggle browser local database usage.</p>
                </div>
                <span className="text-xs font-bold text-status-normal bg-status-normal-bg px-2.5 py-1 rounded-full uppercase">Enabled</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div>
                  <h4 className="text-sm font-medium text-foreground">Auto OCR analysis</h4>
                  <p className="text-xs text-muted-foreground">Run layout analyzer on pdf upload immediately.</p>
                </div>
                <input type="checkbox" className="rounded border-border h-4 w-4 accent-primary" defaultChecked />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default Overview Dashboard view
    return (
      <>
        {/* Welcome */}
        <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-primary p-6 text-primary-foreground elevated-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold">Welcome, {profile?.full_name?.split(' ')[0] || 'Staff'} 👋</h2>
              <p className="mt-1 text-primary-foreground/80">
                {profile?.department ? `${profile.department} Department` : 'Medical Staff'} · {tasks.filter(t=>!t.done).length} pending tasks require your attention.
              </p>
            </div>
            <div className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/15">
              <Users className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Patients" value={patients.length.toString()} subtitle="Admitted files" icon={Users} trend="up" trendValue="+4" />
          <StatCard title="Pending Reports" value={reports.filter(r=>r.status==='Pending').length.toString()} subtitle="Needs assignment" icon={Clock} variant="warning" />
          <StatCard title="Critical Cases" value={alerts.length.toString()} subtitle="Immediate attention" icon={AlertTriangle} variant="critical" />
          <StatCard title="Reports Today" value="47" subtitle="32 analyzed by AI" icon={FileText} trend="up" trendValue="+18%" variant="primary" />
        </div>

        {/* Chart + Activity */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Bar Chart */}
          <div className="lg:col-span-3 rounded-xl border border-border bg-card p-5 card-shadow">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-foreground">Reports by Department</h3>
              <span className="text-xs text-muted-foreground">This week</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={departmentData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(213 20% 92%)" />
                <XAxis dataKey="dept" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="reports" fill="hsl(210 78% 22%)" radius={[4, 4, 0, 0]} name="Total Reports" />
                <Bar dataKey="critical" fill="hsl(0 84% 58%)" radius={[4, 4, 0, 0]} name="Critical" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
            <h3 className="font-display font-semibold text-foreground mb-4">Recent Activity</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {activities.map((item, i) => {
                const Icon = activityIcons[item.type] || Activity;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className={cn('mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg', activityColors[item.type] || 'bg-muted')}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-foreground">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.patient} · {item.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pending Tasks + Quick Actions */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Tasks */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 card-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">Pending Tasks</h3>
              <CheckSquare className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="space-y-3">
              {tasks.map((task, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/30 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={task.done}
                    onChange={() => handleToggleTask(i)}
                    className="rounded border-border h-4 w-4 accent-primary flex-shrink-0 cursor-pointer" 
                  />
                  <div className="flex-1 min-w-0">
                    <p className={cn('text-sm text-foreground', task.done && 'line-through text-muted-foreground')}>{task.task}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Due: {task.due}</p>
                  </div>
                  <span className={priorityStyles[task.priority]}>{task.priority}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-border bg-card p-5 card-shadow">
            <h3 className="font-display font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid gap-2.5">
              {[
                { label: 'Upload New Report', icon: Upload, href: '/staff-dashboard/upload', color: 'gradient-hero text-primary-foreground border-0' },
                { label: 'Register Patient', icon: Users, href: '/staff-dashboard/patients', color: 'bg-teal/10 text-teal border-teal/20' },
                { label: 'Schedule Appointment', icon: Calendar, href: '/staff-dashboard/schedule', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
                { label: 'Send Alert', icon: AlertTriangle, href: '/staff-dashboard/alerts', color: 'bg-status-critical-bg text-status-critical border-status-critical/20' },
                { label: 'System Settings', icon: Settings, href: '/staff-dashboard/settings', color: 'bg-muted text-foreground border-border' },
              ].map((action) => (
                <Link key={action.label} to={action.href}>
                  <Button
                    variant="outline"
                    className={cn('justify-start gap-2.5 w-full text-sm font-medium', action.color)}
                  >
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <DashboardLayout navItems={navItems} title="Staff" roleColor="bg-indigo-100 text-indigo-600">
      <div className="space-y-6">
        {renderContent()}
      </div>
    </DashboardLayout>
  );
}
