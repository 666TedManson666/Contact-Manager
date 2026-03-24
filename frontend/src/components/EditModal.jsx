import { useState, useEffect } from 'react';
import { updateContact } from '../lib/api';

export default function EditModal({ contact, onClose, onUpdated, onToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (contact) {
      const { name, email, subject, message } = contact;
      setForm({ name, email, subject, message });
    }
  }, [contact]);

  if (!contact) return null;

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await updateContact(contact.id, form);
      onUpdated(updated);
      onClose();
      onToast({ type: 'success', message: 'Contacto actualizado correctamente.' });
    } catch (err) {
      const msg = err.response?.data?.error || 'No se pudo actualizar el contacto.';
      onToast({ type: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Backdrop */
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-fade-in" />

      {/* Panel */}
      <div className="relative w-full max-w-lg glass rounded-2xl p-7 animate-slide-up shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </span>
            <div>
              <h2 id="edit-modal-title" className="text-lg font-bold text-slate-100">Editar Contacto</h2>
              <p className="text-xs text-slate-500">ID #{contact.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar modal"
            className="btn-ghost p-2 rounded-lg"
          >
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <form id="edit-form" onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edit-name" className="label">Nombre</label>
              <input id="edit-name" name="name" type="text" value={form.name} onChange={handleChange} required maxLength={100} className="input" />
            </div>
            <div>
              <label htmlFor="edit-email" className="label">Email</label>
              <input id="edit-email" name="email" type="email" value={form.email} onChange={handleChange} required maxLength={150} className="input" />
            </div>
          </div>
          <div>
            <label htmlFor="edit-subject" className="label">Asunto</label>
            <input id="edit-subject" name="subject" type="text" value={form.subject} onChange={handleChange} required maxLength={200} className="input" />
          </div>
          <div>
            <label htmlFor="edit-message" className="label">Mensaje</label>
            <textarea id="edit-message" name="message" rows={4} value={form.message} onChange={handleChange} required className="input resize-none" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1">
              Cancelar
            </button>
            <button type="submit" form="edit-form" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Guardando…
                </>
              ) : (
                'Guardar Cambios'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
