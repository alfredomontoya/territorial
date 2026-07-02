import { NavLink } from 'react-router-dom';
import { useSidebar } from '../../hooks/useSidebar';

const menuItems = [
  { icon: '📊', label: 'Dashboard', path: '/' },
  { icon: '👤', label: 'Propietarios', path: '/propietarios' },
  { icon: '🏠', label: 'Terrenos', path: '/terrenos' },
  { icon: '📋', label: 'Reportes', path: '/reportes' },
];

const bottomItems = [
  { icon: '⚙️', label: 'Configuración', path: '/configuracion' },
];

export function Sidebar() {
  const { expanded, setExpanded } = useSidebar();

  return (
    <>
      <div
        className={`fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden ${
          expanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setExpanded(false)}
      />

      <aside
        className={`fixed lg:static top-16 left-0 z-20 h-[calc(100vh-4rem)]
          bg-primary-800 dark:bg-primary-950 text-white
          transition-all duration-300 flex flex-col
          ${expanded ? 'w-64' : 'w-0 lg:w-16 overflow-hidden lg:overflow-visible'}`}
      >
        <div className="flex-shrink-0 flex items-center h-14 px-4 border-b border-primary-700 dark:border-primary-900">
          <span className="text-lg font-bold whitespace-nowrap">🏛️</span>
          {expanded && <span className="ml-3 font-semibold whitespace-nowrap">Territorial</span>}
        </div>

        <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors
                hover:bg-primary-700 dark:hover:bg-primary-900
                ${isActive ? 'bg-primary-600 dark:bg-primary-800 font-medium' : 'text-primary-100'}`
              }
            >
              <span className="flex-shrink-0 text-lg">{item.icon}</span>
              {expanded && <span className="whitespace-nowrap">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="flex-shrink-0 border-t border-primary-700 dark:border-primary-900 py-2">
          {bottomItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors
                hover:bg-primary-700 dark:hover:bg-primary-900
                ${isActive ? 'bg-primary-600 dark:bg-primary-800 font-medium' : 'text-primary-100'}`
              }
            >
              <span className="flex-shrink-0 text-lg">{item.icon}</span>
              {expanded && <span className="whitespace-nowrap">{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </aside>
    </>
  );
}
