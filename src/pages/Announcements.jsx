import { useData } from '../Context/DataContext';

export default function Announcements() {
  const { announcements } = useData();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2"><span className="text-yellow-400">Announcements</span></h1>
      <p className="text-slate-400 mb-6">Latest news and updates</p>
      <div className="grid gap-5">
        {announcements.map(a => (
          <div key={a.id} className="glass p-6">
            <div className="flex items-start justify-between">
              <h3 className="font-bold text-lg">{a.title}</h3>
              <span style={{background:'rgba(212,175,55,0.2)', color:'#D4AF37'}} className="text-xs px-2 py-1 rounded">
                {a.category || 'General'}
              </span>
            </div>
            <p className="text-slate-400 text-xs mt-1">{a.date}</p>
            <p className="text-slate-300 text-sm mt-2">{a.body || a.content || ''}</p>
          </div>
        ))}
      </div>
    </div>
  );
}