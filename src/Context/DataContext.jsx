import { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

const initialResources = [
  { id:1, title:'HCI Notes', course:'INS404', type:'Lecture Note', folder:'Lecture Notes', uploaded:'2025-01-10', approved: true, downloads: 12, fileName: 'hci-notes.txt' },
  { id:2, title:'Database Past Paper', course:'INS301', type:'Past Paper', folder:'Past Papers', uploaded:'2025-01-08', approved: true, downloads: 8, fileName: 'db-pastpaper.txt' },
  { id:3, title:'Software Engineering Slides', course:'INS402', type:'Lecture Note', folder:'Lecture Notes', uploaded:'2025-02-20', approved: true, downloads: 9, fileName: 'se-slides.txt' },
  { id:4, title:'Networking Midterm Past Paper', course:'INS405', type:'Past Paper', folder:'Past Papers', uploaded:'2025-03-05', approved: true, downloads: 14, fileName: 'networks-midterm.txt' },
  { id:5, title:'Operating Systems Study Sheet', course:'INS303', type:'Study Material', folder:'Study Materials', uploaded:'2025-04-18', approved: true, downloads: 5, fileName: 'os-study-sheet.txt' },
  { id:6, title:'Java Programming Notes', course:'CS201', type:'Lecture Note', folder:'Lecture Notes', uploaded:'2025-05-12', approved: true, downloads: 7, fileName: 'java-notes.txt' },
  { id:7, title:'Data Structures Past Paper', course:'CS202', type:'Past Paper', folder:'Past Papers', uploaded:'2025-06-01', approved: true, downloads: 11, fileName: 'ds-pastpaper.txt' },
  { id:8, title:'Algorithms Problem Set', course:'CS301', type:'Study Material', folder:'Study Materials', uploaded:'2025-06-15', approved: true, downloads: 6, fileName: 'algorithms-problems.txt' },
  { id:9, title:'Web Development Notes', course:'CS302', type:'Lecture Note', folder:'Lecture Notes', uploaded:'2025-07-02', approved: true, downloads: 4, fileName: 'webdev-notes.txt' },
  { id:10, title:'Database Systems Revision Guide', course:'INS301', type:'Study Material', folder:'Study Materials', uploaded:'2025-07-20', approved: true, downloads: 10, fileName: 'db-revision-guide.txt' },
];

const initialGroups = [
  { id:1, name:'HCI Study Group', course:'INS404', members:45, schedule:'Mon & Wed 4pm', joinedBy:[] },
  { id:2, name:'Database Masters', course:'INS301', members:32, schedule:'Tue & Thu 3pm', joinedBy:[] },
  { id:3, name:'Network Warriors', course:'INS405', members:28, schedule:'Fri 2pm', joinedBy:[] },
  { id:4, name:'Software Dev Club', course:'INS402', members:50, schedule:'Sat 10am', joinedBy:[] },
  { id:5, name:'AI & Machine Learning', course:'CS401', members:38, schedule:'Mon & Thu 5pm', joinedBy:[] },
  { id:6, name:'Cybersecurity Circle', course:'CS403', members:22, schedule:'Wed 6pm', joinedBy:[] },
];

const initialAnnouncements = [
  { id:1, title:'Exam Timetable Released', date:'2026-06-10', category:'Exams', body:'...' },
  // ...keep existing
];

export function DataProvider({ children }) {
  const [resources, setResources] = useState(initialResources);
  const [groups, setGroups] = useState(initialGroups);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);

  // Admin actions
  function addAnnouncement(item) { setAnnouncements(prev => [{ ...item, id: Date.now() }, ...prev]); }
  function deleteAnnouncement(id) { setAnnouncements(prev => prev.filter(a => a.id !== id)); }
  function approveResource(id) { setResources(prev => prev.map(r => r.id===id ? {...r, approved:true} : r)); }
  function deleteResource(id) { setResources(prev => prev.filter(r => r.id !== id)); }
  function addGroup(group) {
    setGroups(prev => [...prev, {
      ...group,
      id: Date.now(),
      members: group.members ?? 0,
      joinedBy: group.joinedBy || [],
    }]);
  }
  function deleteGroup(id) { setGroups(prev => prev.filter(g => g.id !== id)); }
  function addResource(res) {
    setResources(prev => [...prev, {
      ...res,
      id: Date.now(),
      approved: true,
      downloads: 0,
      folder: res.folder || res.type || 'Misc',
      downloadUrl: res.fileObject ? URL.createObjectURL(res.fileObject) : undefined,
    }]);
  }

  // Track downloads (simulated)
  function downloadResource(id) {
    setResources(prev => prev.map(r => r.id === id ? { ...r, downloads: (r.downloads||0) + 1 } : r));
  }

  // Student actions
  function joinGroup(groupId, userId) {
    setGroups(prev => prev.map(g =>
      g.id === groupId && !g.joinedBy.includes(userId)
        ? { ...g, members: g.members + 1, joinedBy: [...g.joinedBy, userId] }
        : g
    ));
  }

  return (
    <DataContext.Provider value={{ resources, groups, announcements, addAnnouncement, deleteAnnouncement, approveResource, deleteResource, addGroup, deleteGroup, addResource, joinGroup, downloadResource }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);