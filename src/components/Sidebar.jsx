import { CLIENTS } from "../utils/constants.js";

const PRODUCTION = ["Shoots", "Post", "Deliveries"];
const INTERNAL = ["Admin", "Hiring"];

function Nav() {
  return (
    <nav>
      <p className="mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Production</p>
      <span className="block py-[3px] text-ink">All work</span>
      {PRODUCTION.map((label) => (
        <span key={label} className="block py-[3px] text-ink-soft">
          {label}
        </span>
      ))}

      <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Clients</p>
      {CLIENTS.map((client) => (
        <span key={client.name} className="block py-[3px] text-ink-soft">
          {client.name}
        </span>
      ))}

      <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Internal</p>
      {INTERNAL.map((label) => (
        <span key={label} className="block py-[3px] text-ink-soft">
          {label}
        </span>
      ))}
    </nav>
  );
}

export function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="hidden w-[218px] shrink-0 border-r border-rule bg-sidebar px-[22px] py-[34px] md:block">
        <div className="mb-5 border-b border-rule pb-3.5 font-serif text-[19px] italic">Workspace</div>
        <Nav />
      </aside>

      {open ? (
        <div className="md:hidden">
          <button type="button" className="fixed inset-0 z-30 bg-ink/30" aria-label="Close menu" onClick={onClose} />
          <aside className="fixed inset-y-0 left-0 z-40 w-full overflow-y-auto bg-sidebar">
            <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3">
              <span className="font-serif text-[19px] italic">Workspace</span>
              <button type="button" className="text-[13px] text-muted" onClick={onClose}>
                Close
              </button>
            </div>
            <div className="px-4 py-6">
              <Nav />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
