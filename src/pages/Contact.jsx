import { useState } from 'react';
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Contact <span style={{color:'#D4AF37'}}>Us</span></h1>
      <p className="text-slate-400 mb-6">Get in touch with the UTG Smart Hub team</p>
      {sent ? (
        <div className="glass p-8 text-center">
          <div className="text-5xl mb-4">📬</div>
          <h2 style={{color:'#D4AF37'}} className="text-2xl font-bold mb-2">Message Sent!</h2>
          <p className="text-slate-300">We'll get back to you soon.</p>
        </div>
      ) : (
        <div className="glass p-8 flex flex-col gap-5">
          {['Your Name','Your Email','Subject'].map(p => (
            <div key={p}>
              <label className="text-sm text-slate-400 mb-1 block">{p}</label>
              <input placeholder={p}
                className="w-full px-4 py-2 rounded-lg text-white outline-none"
                style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
            </div>
          ))}
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Message</label>
            <textarea rows={4} placeholder="Your message..."
              className="w-full px-4 py-2 rounded-lg text-white outline-none resize-none"
              style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
          </div>
          <button className="btn-gold text-base py-3" onClick={() => setSent(true)}>Send Message</button>
        </div>
      )}
    </div>
  );
}