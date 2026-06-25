const items = [
  { id:1, title:'Exam Timetable Released', date:'2026-06-10', category:'Exams', body:'The semester exam timetable has been released. Please check the UTG portal for your schedule.' },
  { id:2, title:'Course Registration Opens', date:'2026-09-24', category:'Registration', body:'Course registration for the new semester opens January 15th. Log in to register your courses.' },
  { id:3, title:'New Resources Added', date:'2026-07-05', category:'Resources', body:'Over 200 new lecture notes and past papers have been added to the resource library.' },
];
export default function Announcements() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2"><span style={{color:'#D4AF37'}}>Announcements</span></h1>
      <p className="text-slate-400 mb-6">Latest news from UTG SITC</p>
      <div className="grid gap-5">
        {items.map(a => (
          <div key={a.id} className="glass p-6">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-bold text-lg">{a.title}</h3>
              <span style={{background:'rgba(212,175,55,0.2)', color:'#D4AF37'}} className="text-xs px-3 py-1 rounded-full">{a.category}</span>
            </div>
            <p className="text-slate-400 text-xs mb-3">📅 {a.date}</p>
            <p className="text-slate-300 text-sm">{a.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}