import { useState } from 'react';
import { useData } from '../Context/DataContext';

export default function AdminPanel() {
  const { resources, groups, announcements, approveResource, deleteResource, addGroup, deleteGroup, addAnnouncement, deleteAnnouncement } = useData();
  const [tab, setTab] = useState('resources');
  const [newGroup, setNewGroup] = useState({ name:'', course:'', schedule:'' });
  const [newAnnouncement, setNewAnnouncement] = useState({ title:'', category:'', body:'' });
  const [groupNotice, setGroupNotice] = useState('');

  function handleCreateGroup() {
    if (!newGroup.name.trim() || !newGroup.course.trim() || !newGroup.schedule.trim()) {
      setGroupNotice('Please fill in all group fields.');
      return;
    }
    addGroup({ ...newGroup, members: 0 });
    setNewGroup({ name:'', course:'', schedule:'' });
    setGroupNotice('New group created successfully.');
    setTimeout(() => setGroupNotice(''), 3000);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Admin <span style={{color:'#D4AF37'}}>Panel</span></h1>
      <p className="text-slate-400 mb-6">Manage the UTG Smart Hub platform</p>

      {/* Tabs */}
      <div className="flex gap-3 mb-8">
        {['resources','groups','announcements'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={tab===t ? 'btn-gold text-sm capitalize' : 'btn-outline text-sm capitalize'}>
            {t}
          </button>
        ))}
      </div>

      {/* Resources Tab */}
      {tab === 'resources' && (
        <div className="grid gap-4">
          <h2 className="font-bold text-lg">Submitted Resources</h2>
          {resources.map(r => (
            <div key={r.id} className="glass p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{r.title}</p>
                <p className="text-slate-400 text-sm">{r.course} • {r.type}</p>
              </div>
              <div className="flex gap-2">
                {!r.approved && (
                  <button onClick={() => approveResource(r.id)} className="btn-gold text-sm">Approve</button>
                )}
                {r.approved && <span style={{color:'#4ade80'}} className="text-sm">✓ Approved</span>}
                <button onClick={() => deleteResource(r.id)}
                  className="btn-outline text-sm" style={{borderColor:'#f87171', color:'#f87171'}}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Groups Tab */}
      {tab === 'groups' && (
        <div>
          <h2 className="font-bold text-lg mb-4">Manage Study Groups</h2>
          <div className="glass p-6 mb-6 flex flex-col gap-4">
            <h3 style={{color:'#D4AF37'}} className="font-semibold">Create New Group</h3>
            {[['name','Group Name','e.g. AI Study Circle'],['course','Course Code','e.g. INS501'],['schedule','Schedule','e.g. Mon 5pm']].map(([k,label,ph]) => (
              <div key={k}>
                <label className="text-sm text-slate-400 mb-1 block">{label}</label>
                <input value={newGroup[k]} onChange={e => setNewGroup({...newGroup,[k]:e.target.value})}
                  placeholder={ph}
                  className="w-full px-4 py-2 rounded-lg text-white outline-none"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}}/>
              </div>
            ))}
            {groupNotice && <div className="text-sm text-slate-300">{groupNotice}</div>}
            <button type="button" onClick={handleCreateGroup}
              className="btn-gold">Add Group</button>
          </div>
          <div className="grid gap-4">
            {groups.map(g => (
              <div key={g.id} className="glass p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{g.name}</p>
                  <p className="text-slate-400 text-sm">{g.course} • {g.members} members</p>
                </div>
                <button onClick={() => deleteGroup(g.id)}
                  className="btn-outline text-sm" style={{borderColor:'#f87171', color:'#f87171'}}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Announcements Tab */}
      {tab === 'announcements' && (
        <div>
          <h2 className="font-bold text-lg mb-4">Manage Announcements</h2>
          <div className="glass p-6 mb-6 flex flex-col gap-4">
            <h3 style={{color:'#D4AF37'}} className="font-semibold">Post New Announcement</h3>
            {[['title','Title','e.g. New semester starts'],['category','Category','e.g. Exams'],].map(([k,label,ph]) => (
              <div key={k}>
                <label className="text-sm text-slate-400 mb-1 block">{label}</label>
                <input value={newAnnouncement[k]} onChange={e => setNewAnnouncement({...newAnnouncement,[k]:e.target.value})}
                  placeholder={ph}
                  className="w-full px-4 py-2 rounded-lg text-white outline-none"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}}/>
              </div>
            ))}
            <div>
              <label className="text-sm text-slate-400 mb-1 block">Body</label>
              <textarea rows={3} value={newAnnouncement.body}
                onChange={e => setNewAnnouncement({...newAnnouncement, body:e.target.value})}
                className="w-full px-4 py-2 rounded-lg text-white outline-none resize-none"
                style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}}/>
            </div>
            <button onClick={() => {
              addAnnouncement({...newAnnouncement, date: new Date().toISOString().slice(0,10)});
              setNewAnnouncement({title:'',category:'',body:''});
            }} className="btn-gold">Post Announcement</button>
          </div>
          <div className="grid gap-4">
            {announcements.map(a => (
              <div key={a.id} className="glass p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-slate-400 text-sm">{a.category} • {a.date}</p>
                </div>
                <button onClick={() => deleteAnnouncement(a.id)}
                  className="btn-outline text-sm" style={{borderColor:'#f87171', color:'#f87171'}}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}