
export default function Dashboard() {
  const stats = [
    { icon:'📚', label:'Resources Downloaded', value:'24' },
    { icon:'👥', label:'Groups Joined', value:'3' },
    { icon:'⬆️', label:'Resources Uploaded', value:'5' },
    { icon:'⭐', label:'Saved Resources', value:'12' },
  ];
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">My <span style={{color:'#D4AF37'}}>Dashboard</span></h1>
      <p className="text-slate-400 mb-6">Welcome back, Student!</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="glass p-5 text-center">
            <div className="text-3xl mb-2">{s.icon}</div>
            <div style={{color:'#D4AF37'}} className="text-2xl font-bold">{s.value}</div>
            <div className="text-slate-400 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="glass p-6">
        <h2 className="font-bold text-lg mb-4">Recent Activity</h2>
        {['Downloaded HCI Notes','Joined Database Masters group','Uploaded Networking Guide'].map((a,i) => (
          <div key={i} className="flex items-center gap-3 py-3 border-b border-white/10 last:border-0">
            <span style={{color:'#D4AF37'}}>•</span>
            <span className="text-slate-300 text-sm">{a}</span>
          </div>
        ))}
      </div>
    </div>
  );
}