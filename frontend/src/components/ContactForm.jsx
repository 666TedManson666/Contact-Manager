import { useState } from 'react';
import { createContact } from '../lib/api';

const INITIAL = { name: '', email: '', subject: '', message: '' };

export default function ContactForm({ onCreated, onToast }) {
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newContact = await createContact(form);
      onCreated(newContact);
      setForm(INITIAL);
      onToast({ type: 'success', message: 'Contacto guardado y email enviado correctamente.' });
    } catch (err) {
      const msg = err.response?.data?.error || 'No se pudo guardar el contacto.';
      onToast({ type: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass rounded-2xl p-7 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-700/20 text-brand-400">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-100">Nuevo Contacto</h2>
          <p className="text-xs text-slate-500 mt-0.5">Complete el formulario y guarde el registro</p>
        </div>
      </div>

      <form id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Name */}
        <div>
          <label htmlFor="name" className="label">Nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="María García"
            required
            maxLength={100}
            className="input"
            autoComplete="off"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="maria@ejemplo.com"
            required
            maxLength={150}
            className="input"
            autoComplete="off"
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className="label">Asunto</label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={handleChange}
            placeholder="Consulta general"
            required
            maxLength={200}
            className="input"
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="label">Mensaje</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Escribe tu mensaje aquí..."
            required
            className="input resize-none"
          />
        </div>

        <button
          type="submit"
          form="contact-form"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Guardando…
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Guardar Contacto
            </>
          )}
        </button>
      </form>
    </section>
  );
}
