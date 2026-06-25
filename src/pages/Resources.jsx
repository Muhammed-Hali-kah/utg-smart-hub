
import { useState } from 'react';
import { useData } from '../Context/DataContext';
import { useAuth } from '../Context/AuthContext';

export default function Resources() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedFolder, setSelectedFolder] = useState('All');
  const [notice, setNotice] = useState('');
  const types = ['All |', 'Lecture Note |', 'Past Paper |', 'Study Material'];
  const { resources, downloadResource } = useData();
  const { currentUser } = useAuth();

  const approved = resources.filter(r => r.approved !== false);
  const folderGroups = approved.reduce((groups, resource) => {
    const folder = resource.folder || resource.type || 'Other';
    groups[folder] = groups[folder] || [];
    groups[folder].push(resource);
    return groups;
  }, {});
  const visibleByType = approved.filter(r =>
    (filter === 'All' || r.type === filter) &&
    (r.title.toLowerCase().includes(search.toLowerCase()) || r.course.toLowerCase().includes(search.toLowerCase()))
  );
  const filtered = visibleByType.filter(r =>
    selectedFolder === 'All' || (r.folder || r.type) === selectedFolder
  );

  function handleDownload(r) {
    downloadResource(r.id);
    if (r.downloadUrl) {
      const a = document.createElement('a');
      a.href = r.downloadUrl;
      a.download = r.fileName || `${r.title}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    const blob = new Blob([`Resource: ${r.title}\nCourse: ${r.course}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = r.fileName || `${r.title}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function handleShare(r) {
    const shareText = `Check out this UTG resource: ${r.title} (${r.course})`;
    const shareUrl = r.downloadUrl && r.downloadUrl.startsWith('/')
      ? `${window.location.origin}${r.downloadUrl}`
      : `${window.location.origin}/resources`;
    if (navigator.share) {
      try {
        await navigator.share({ title: r.title, text: shareText, url: shareUrl });
        setNotice('Shared successfully!');
        return;
      } catch (error) {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setNotice('Link copied to clipboard!');
    } catch (error) {
      setNotice('Unable to share on this browser.');
    }
    setTimeout(() => setNotice(''), 2200);
  }
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Resource <span style={{color:'#D4AF37'}}>Library</span></h1>
      <p className="text-slate-400 mb-6">Browse and download academic materials</p>
      {notice && <div className="mb-4 rounded-xl border border-yellow-500 bg-yellow-950/40 px-4 py-3 text-sm text-yellow-200">{notice}</div>}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by title or course..."
            className="glass px-4 py-2 text-white placeholder-slate-400 outline-none flex-1 min-w-48"
            style={{background:'rgba(255,255,255,0.05)'}} />
          <div className="flex gap-2 flex-wrap">
            {types.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                className={filter===t ? 'btn-gold text-sm' : 'btn-outline text-sm'}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {Object.entries(folderGroups).map(([folder, items]) => (
            <button key={folder} type="button" onClick={() => setSelectedFolder(folder)}
              className={`glass p-5 text-left transition duration-200 ease-out hover:-translate-y-0.5 ${selectedFolder === folder ? 'border-blue-400 shadow-xl' : 'border-transparent'}`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-lg">{folder}</h3>
                  <p className="text-slate-400 text-sm mt-1">{items.length} file{items.length !== 1 ? 's' : ''}</p>
                </div>
                <span className="text-2xl">📁</span>
              </div>
              <p className="mt-4 text-xs uppercase tracking-wide text-slate-400">Click to open folder</p>
            </button>
          ))}
        </div>
      </div>
      {selectedFolder !== 'All' ? (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <button onClick={() => setSelectedFolder('All')} className="btn-outline text-sm">Back to Folders</button>
            <div className="text-slate-300 text-sm">Showing <strong>{selectedFolder}</strong> files</div>
          </div>
          <div className="grid gap-4">
            {filtered.map(r => (
              <div key={r.id} className="glass p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{r.type==='Past Paper' ? '📝' : r.type==='Lecture Note' ? '📖' : '📋'}</span>
                  <div>
                    <h3 className="font-semibold">{r.title}</h3>
                    <p className="text-slate-400 text-sm">{r.course} • {r.type} • {r.uploaded}</p>
                    <p className="text-slate-400 text-xs">Folder: {r.folder || r.type}</p>
                    <p className="text-slate-400 text-xs mt-1">Downloads: {r.downloads || 0}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="btn-outline text-sm" onClick={() => handleShare(r)}>Share</button>
                  <button className="text-sm rounded-lg px-4 py-2 font-semibold text-white bg-blue-600 transition hover:bg-blue-500 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    onClick={() => handleDownload(r)}
                    title="Download this resource">
                    Download
                  </button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && <p className="text-slate-400 text-center py-10">No files found in this folder.</p>}
          </div>
        </>
      ) : (
        <div className="py-16 text-center text-slate-400">Click a folder above to view contents for download.</div>
      )}
    </div>
  );
}