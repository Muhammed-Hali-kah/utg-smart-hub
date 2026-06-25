import { useState } from 'react';
import { useData } from '../Context/DataContext';
import { useAuth } from '../Context/AuthContext';

export default function Upload() {
  const [form, setForm] = useState({ title:'', course:'', type:'Lecture Note', file:null });
  const [done, setDone] = useState(false);
  const { addResource } = useData();
  const { currentUser } = useAuth();

  const handle = e => {
    e.preventDefault();
    if (!currentUser) return;
    const res = {
      title: form.title,
      course: form.course,
      type: form.type,
      uploaded: new Date().toISOString().split('T')[0],
      fileName: form.file ? form.file.name : undefined,
      uploader: currentUser?.email || currentUser?.name || 'anonymous',
      fileObject: form.file,
    };
    addResource(res);
    setDone(true);
  };
  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Upload <span style={{color:'#D4AF37'}}>Resource</span></h1>
      <p className="text-slate-400 mb-6">Share your notes with the UTG community</p>
      {done ? (
        <div className="glass p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 style={{color:'#D4AF37'}} className="text-2xl font-bold mb-2">Upload Successful!</h2>
          <p className="text-slate-300 mb-6">Your resource has been submitted for review.</p>
          <button className="btn-gold" onClick={() => setDone(false)}>Upload Another</button>
        </div>
      ) : (
        <form onSubmit={handle} className="glass p-8 flex flex-col gap-5">
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Resource Title</label>
            <input required value={form.title} onChange={e => setForm({...form, title:e.target.value})}
              placeholder="e.g. HCI Lecture Notes Week 3"
              className="w-full px-4 py-2 rounded-lg text-white outline-none"
              style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Course Code</label>
            <input required value={form.course} onChange={e => setForm({...form, course:e.target.value})}
              placeholder="e.g. INS404"
              className="w-full px-4 py-2 rounded-lg text-white outline-none"
              style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Resource Type</label>
            <select value={form.type} onChange={e => setForm({...form, type:e.target.value})}
              className="w-full px-4 py-2 rounded-lg text-white outline-none"
              style={{background:'rgba(13,31,60,1)', border:'1px solid rgba(212,175,55,0.3)'}}>
              <option>Lecture Note</option>
              <option>Past Paper</option>
              <option>Study Material</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-1 block">File</label>
            <input required type="file"
              onChange={e => setForm({...form, file:e.target.files[0]})}
              className="w-full text-slate-300 text-sm" />
          </div>
          <button type="submit" className="btn-gold text-base py-3">Submit Resource</button>
        </form>
      )}
    </div>
  );
}