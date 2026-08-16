import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center text-center px-4">
      {/* Badge de Error */}
      <span className="rounded-full bg-[var(--color-primary-light)] px-4 py-1.5 text-sm font-semibold text-[var(--color-primary)] border border-[var(--color-brand-border)]">
        Error 404
      </span>

      {/* Título Principal */}
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-[var(--color-brand-title)] sm:text-5xl">
        Página no encontrada
      </h1>

      {/* Descripción */}
      <p className="mt-4 text-base text-[var(--color-brand-text)] max-w-md">
        Lo sentimos, la página que estás buscando no existe o fue movida a otra dirección.
      </p>

      {/* Botón de Acción */}
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
        >
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
};