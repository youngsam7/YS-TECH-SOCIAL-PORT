import { useEffect, useState } from 'react';
import { Send, X, Paperclip } from 'lucide-react';

export default function MessageForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const show = () => { setOpen(true); setNotice(''); };
    window.addEventListener('ystech:open-message', show);
    return () => window.removeEventListener('ystech:open-message', show);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const update = (key, value) => {
    setForm(old => ({ ...old, [key]: value }));
    setErrors(old => ({ ...old, [key]: '' }));
    setNotice('');
  };

  const submit = event => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.message.trim()) next.message = 'Please write a message.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setNotice('The form is ready, but private message delivery still needs to be connected. Your entries have been kept.');
  };

  return <>
    {open && <div className="message-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section id="message" className="message-modal panel" role="dialog" aria-modal="true" aria-labelledby="message-title">
        <div className="message-modal-heading"><div><span className="eyebrow">PRIVATE MESSAGE</span><h2 id="message-title">Send YS Tech a message</h2><p className="muted">Ask a question, share a suggestion or tell me about a project. Nothing is posted publicly.</p></div><button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close message form"><X size={19}/></button></div>
        <form className="message-form" onSubmit={submit} noValidate>
          <div className="form-grid">
            <label>Your name<input value={form.name} onChange={event => update('name', event.target.value)} placeholder="Your name" aria-invalid={!!errors.name}/>{errors.name && <small className="field-error">{errors.name}</small>}</label>
            <label>Email address<input type="email" value={form.email} onChange={event => update('email', event.target.value)} placeholder="you@example.com" aria-invalid={!!errors.email}/>{errors.email && <small className="field-error">{errors.email}</small>}</label>
          </div>
          <label>Subject <span className="optional">(optional)</span><input value={form.subject} onChange={event => update('subject', event.target.value)} placeholder="What is this about?"/></label>
          <label>Your message<textarea rows="5" value={form.message} onChange={event => update('message', event.target.value)} placeholder="Tell me a little about what you have in mind…" aria-invalid={!!errors.message}/>{errors.message && <small className="field-error">{errors.message}</small>}</label>
          <div className="form-actions"><label className="attach-button"><Paperclip size={15}/>{file ? file.name : 'Attach a file'}<input type="file" onChange={event => setFile(event.target.files?.[0] || null)} hidden/></label><button className="button button-primary" type="submit">Send message <Send size={14}/></button></div>
          {notice && <p className="form-notice" role="status">{notice}</p>}
        </form>
      </section>
    </div>}
  </>;
}
