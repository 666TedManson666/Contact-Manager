import { useState, useEffect, useCallback } from 'react';
import { getContacts } from './lib/api';
import ContactForm  from './components/ContactForm';
import ContactList  from './components/ContactList';
import EditModal    from './components/EditModal';
import Toast        from './components/Toast';

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [editing,  setEditing]  = useState(null);
  const [toast,    setToast]    = useState(null);

  const showToast = useCallback((msg) => setToast(msg), []);

  useEffect(() => {
    getContacts()
      .then(setContacts)
      .catch(() => showToast({ type: 'error', message: 'Error al cargar los contactos.' }))
      .finally(() => setLoading(false));
  }, [showToast]);

  const handleCreated = (contact) => setContacts((prev) => [contact, ...prev]);
  const handleUpdated = (updated) => setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  const handleDeleted = (id)      => setContacts((prev) => prev.filter((c) => c.id !== id));

  return (
    <div className="min-h-screen flex flex-col">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
        {/* Rodelag gradient accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-brand-700 via-brand-500 to-lime-500" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo mark + name */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl overflow-hidden
                            bg-gradient-to-br from-brand-700 to-lime-600 shadow-lg shadow-brand-700/40">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-white tracking-tight">
                <span className="text-brand-400">R</span>odelag
              </span>
              <span className="hidden sm:inline text-xs text-slate-500 ml-2">· Contact Manager</span>
            </div>
          </div>

          {/* Counter badge */}
          <span className="text-xs font-medium px-3 py-1.5 rounded-full
                           bg-brand-700/20 border border-brand-600/30 text-brand-300">
            {loading ? '…' : contacts.length} contacto{contacts.length !== 1 ? 's' : ''}
          </span>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Rodelag gradient blobs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10" aria-hidden="true">
          <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full
                          bg-brand-700/15 blur-3xl" />
          <div className="absolute -bottom-60 -left-60 w-[700px] h-[700px] rounded-full
                          bg-lime-700/10 blur-3xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 items-start">
          <div className="lg:sticky lg:top-24">
            <ContactForm onCreated={handleCreated} onToast={showToast} />
          </div>
          <ContactList
            contacts={contacts}
            loading={loading}
            onEdit={setEditing}
            onDeleted={handleDeleted}
            onToast={showToast}
          />
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-5 text-center text-xs text-slate-600">
        <span className="text-brand-700">Rodelag</span> · Contact Manager · {new Date().getFullYear()}
      </footer>

      <EditModal
        contact={editing}
        onClose={() => setEditing(null)}
        onUpdated={handleUpdated}
        onToast={showToast}
      />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
