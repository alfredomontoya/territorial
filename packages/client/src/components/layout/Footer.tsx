export function Footer() {
  return (
    <footer className="h-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex items-center justify-center px-4">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        &copy; {new Date().getFullYear()} Territorial. Todos los derechos reservados.
      </p>
    </footer>
  );
}
