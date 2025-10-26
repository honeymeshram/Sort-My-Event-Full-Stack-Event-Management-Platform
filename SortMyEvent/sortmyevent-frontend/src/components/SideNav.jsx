import { NavLink } from "react-router-dom";

export default function SideNav({ items }) {
  return (
    <aside className="w-full md:w-60 shrink-0 border-r bg-white">
      <nav className="p-4 space-y-1">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              `block rounded px-3 py-2 text-sm ${isActive ? "bg-gray-100 font-medium" : "hover:bg-gray-50"}`
            }
          >
            {it.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
