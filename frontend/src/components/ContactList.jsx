import { useState } from 'react';
import { deleteContact } from '../lib/api';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('es-ES', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function ContactCard({ contact, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(contact.id);
    setDeleting(false);
    setConfirmDelete(false);
  };

  return (
    <article className="glass rounded-2xl p-5 flex flex-col gap-3 animate-slide-up group hover:border-white/20 transition-all duration-200">
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-100 truncate">{contact.name}</h3>
          <a
            href={`mailto:${contact.email}`}
            className="text-xs text-brand-400 hover:text-brand-300 transition-colors truncate block"
          >
            {contact.email}
          </a>
        </div>
        <span className="text-[10px] text-slate-500 shrink-0 pt-0.5">{formatDate(contact.created_at)}</span>
      </div>

      {/* Subject badge */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 bg-lime-700/20 text-lime-500 text-xs font-medium px-2.5 py-1 rounded-lg max-w-full truncate">
          <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <span className="truncate">{contact.subject}</span>
        </span>
      </div>

      {/* Message */}
      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{contact.message}</p>

      {/* Actions */}
      {!confirmDelete ? (
        <div className="flex gap-2 pt-1">
          <button
            id={`edit-btn-${contact.id}`}
            onClick={() => onEdit(contact)}
            className="btn-ghost text-xs px-3 py-1.5 flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Editar
          </button>
          <button
            id={`delete-btn-${contact.id}`}
            onClick={() => setConfirmDelete(true)}
            className="btn-danger text-xs px-3 py-1.5 flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Eliminar
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2 pt-1 animate-fade-in">
          <p className="text-xs text-red-400 font-medium">¿Confirmar eliminación?</p>
          <div className="flex gap-2">
            <button onClick={() => setConfirmDelete(false)} className="btn-ghost text-xs px-3 py-1.5 flex-1">
              Cancelar
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="btn-danger text-xs px-3 py-1.5 flex-1 flex items-center justify-center gap-1.5"
            >
              {deleting ? (
                <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              ) : 'Sí, eliminar'}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

export default function ContactList({ contacts, loading, onEdit, onDeleted, onToast }) {
  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      onDeleted(id);
      onToast({ type: 'success', message: 'Contacto eliminado correctamente.' });
    } catch (err) {
      onToast({ type: 'error', message: 'No se pudo eliminar el contacto.' });
    }
  };

  return (
    <section aria-label="Lista de contactos" className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-700/50 text-slate-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </span>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Contactos</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {loading ? 'Cargando…' : `${contacts.length} registro${contacts.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
        {contacts.length > 0 && (
          <span className="text-xs text-slate-500 hidden sm:block">
            Ordenados por más reciente
          </span>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-16">
          <svg className="animate-spin w-8 h-8 text-brand-500" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
        </div>
      )}

      {/* Empty state */}
      {!loading && contacts.length === 0 && (
        <div className="glass rounded-2xl py-16 flex flex-col items-center gap-3 text-slate-500 animate-fade-in">
          <svg className="w-12 h-12 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className="font-medium text-sm">Sin contactos todavía</p>
          <p className="text-xs">Usa el formulario para agregar el primero</p>
        </div>
      )}

      {/* Cards grid */}
      {!loading && contacts.length > 0 && (
        <div className="grid grid-cols-1 gap-4">
          {contacts.map((c) => (
            <ContactCard key={c.id} contact={c} onEdit={onEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}
