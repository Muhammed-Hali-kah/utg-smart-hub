export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">About <span style={{color:'#D4AF37'}}>UTG Smart Hub</span></h1>
      <div className="glass p-8 mb-6">
        <h2 style={{color:'#D4AF37'}} className="font-bold text-xl mb-3">Our Mission</h2>
        <p className="text-slate-300 leading-relaxed">UTG Smart Learning Hub is a digital platform built for students of the University of The Gambia, School of Information Technology and Communication (SITC). Our goal is to make academic resources accessible, collaboration easy, and student success achievable.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {[['🎓','For Students','Built by UTG students, for UTG students. Access everything you need in one place.'],['📖','Open Knowledge','All resources are freely shared within the UTG community.'],['🤝','Collaboration','Connect with peers, form study groups, and learn together.'],['🌍','The Gambia First','Proudly serving students across The Gambia.']].map(([icon,title,desc]) => (
          <div key={title} className="glass p-6">
            <span className="text-3xl">{icon}</span>
            <h3 style={{color:'#D4AF37'}} className="font-bold mt-2 mb-1">{title}</h3>
            <p className="text-slate-300 text-sm">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}