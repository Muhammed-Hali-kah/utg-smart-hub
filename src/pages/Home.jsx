import { Link } from 'react-router-dom';

export default function Home() {
  const stats = [
    { label: 'Resources', value: '200+' },
    { label: 'Students', value: '1000+' },
    { label: 'Study Groups', value: '10+' },
    { label: 'Courses', value: '80+' },
  ];
  const features = [
    { icon: '📚', title: 'Resource Library', desc: 'Access lecture notes, past papers and study materials for all UTG courses.' },
    { icon: '👥', title: 'Study Groups', desc: 'Join or create study groups with fellow UTG students.' },
    { icon: '📢', title: 'Announcements', desc: 'Stay updated with the latest news from UTG SITC.' },
    { icon: '⬆️', title: 'Upload & Share', desc: 'Contribute your notes and help your classmates succeed.' },
  ];
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="glass p-10 text-center mb-10">
        <div style={{color:'#D4AF37'}} className="text-5xl mb-4">🎓</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          UTG <span style={{color:'#D4AF37'}}>Smart Learning</span> Hub
        </h1>
        <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
          The University of The Gambia's central platform for academic resources, collaboration and student success.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/resources"><button className="btn-gold text-base px-6 py-3">Browse Resources</button></Link>
          <Link to="/groups"><button className="btn-outline text-base px-6 py-3">Join Study Groups</button></Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map(s => (
          <div key={s.label} className="glass p-6 text-center">
            <div style={{color:'#D4AF37'}} className="text-3xl font-bold">{s.value}</div>
            <div className="text-slate-400 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <h2 className="text-2xl font-bold mb-6 text-center">What We Offer</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {features.map(f => (
          <div key={f.title} className="glass p-6 flex gap-4 items-start">
            <span className="text-3xl">{f.icon}</span>
            <div>
              <h3 style={{color:'#D4AF37'}} className="font-bold text-lg mb-1">{f.title}</h3>
              <p className="text-slate-300 text-sm">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}