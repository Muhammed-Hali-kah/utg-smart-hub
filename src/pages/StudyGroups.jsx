import { useData } from '../Context/DataContext';
import { useAuth } from '../Context/AuthContext';

export default function StudyGroups() {
  const { groups, joinGroup } = useData();
  const { currentUser } = useAuth();

  function handleJoin(g) {
    if (!currentUser) return alert('Please sign in to join groups.');
    const userId = currentUser.studentId || currentUser.email || currentUser.name;
    joinGroup(g.id, userId);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Study <span style={{color:'#D4AF37'}}>Groups</span></h1>
      <p className="text-slate-400 mb-6">Collaborate with fellow UTG students</p>
      <div className="grid md:grid-cols-2 gap-6">
        {groups.map(g => {
          const joined = currentUser && g.joinedBy && (g.joinedBy.includes(currentUser.studentId || currentUser.email || currentUser.name));
          return (
            <div key={g.id} className="glass p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">👥</span>
                <div>
                  <h3 style={{color:'#D4AF37'}} className="font-bold text-lg">{g.name}</h3>
                  <p className="text-slate-400 text-sm">{g.course}</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm mb-1">👤 {g.members} members</p>
              <p className="text-slate-300 text-sm mb-4">🕐 {g.schedule}</p>
              <button onClick={() => handleJoin(g)} className="btn-gold text-sm w-full" disabled={joined}>{joined ? 'Joined' : 'Join Group'}</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}