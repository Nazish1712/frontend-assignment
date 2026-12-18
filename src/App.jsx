import { useState } from "react";
import { JobList } from "./components/JobList.jsx";
import { CLIENTS, PEOPLE, SOURCE_ITEMS, TODAY } from "./utils/constants.js";
import { formatToday, isDueToday, isOverdue, jobsForMode, ownerNames } from "./utils/jobs.js";

export function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState("normal");
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [client, setClient] = useState("all");
  const [owner, setOwner] = useState("all");

  const handleThemeChange = () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    setIsDark(next === "dark");
  };

  const handleMode = (next) => {
    setMode(next);
    setSearchText("");
    setActiveFilter("all");
    setClient("all");
    setOwner("all");
  };

  const jobs = jobsForMode(SOURCE_ITEMS, mode);
  const term = searchText.trim().toLowerCase();
  const matchedJobs = jobs.filter((job) => {
    if (client !== "all" && job.client !== client) return false;
    if (owner !== "all" && !job.owners.includes(owner)) return false;
    if (!term) return true;
    const text = `${job.title} ${job.client} ${job.brand} ${job.id} ${ownerNames(job)}`.toLowerCase();
    return text.includes(term);
  });

  const filteredJobs = matchedJobs.filter((job) => {
    if (activeFilter === "overdue") return isOverdue(job);
    if (activeFilter === "today") return isDueToday(job);
    if (activeFilter === "blocked") return job.status === "blocked";
    if (activeFilter === "urgent") return job.priority === "urgent" && job.status !== "done";
    if (activeFilter === "in_progress") return job.status === "in_progress";
    if (activeFilter === "done") return job.status === "done";
    return true;
  });

  const overdueCount = matchedJobs.filter((job) => isOverdue(job)).length;
  const blockedCount = matchedJobs.filter((job) => job.status === "blocked").length;
  const tabs = [
    ["all", "All", matchedJobs.length],
    ["overdue", "Overdue", overdueCount],
    ["today", "Due today", matchedJobs.filter((job) => isDueToday(job)).length],
    ["blocked", "Blocked", blockedCount],
    ["urgent", "Urgent", matchedJobs.filter((job) => job.priority === "urgent" && job.status !== "done").length],
    ["in_progress", "In progress", matchedJobs.filter((job) => job.status === "in_progress").length],
    ["done", "Completed", matchedJobs.filter((job) => job.status === "done").length],
  ];

  const modeName = mode === "empty" ? "Empty" : mode === "overloaded" ? "Overloaded" : "Normal";
  const clientName = client === "all" ? "All clients" : client;
  const ownerName = owner === "all" ? "All owners" : PEOPLE.find((person) => person.initials === owner).name;

  return (
    <div className="min-h-screen bg-page font-sans text-[13px] leading-[1.45] text-ink md:flex">
      {menuOpen ? <button type="button" className="fixed inset-0 z-30 bg-ink/30 md:hidden" aria-label="Close menu" onClick={() => setMenuOpen(false)} /> : null}

      <aside className={`${menuOpen ? "fixed inset-y-0 left-0 z-40 w-full" : "hidden"} overflow-y-auto bg-sidebar px-4 py-6 md:static md:block md:w-[218px] md:shrink-0 md:border-r md:border-rule md:px-[22px] md:py-[34px]`}>
        <div className="mb-5 flex items-center justify-between border-b border-rule pb-3.5 md:block">
          <span className="font-serif text-[19px] italic">Workspace</span>
          <button type="button" className="text-[13px] text-muted md:hidden" onClick={() => setMenuOpen(false)}>
            Close
          </button>
        </div>
        <nav>
          <p className="mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Production</p>
          <span className="block py-[3px] text-ink">All work</span>
          {["Shoots", "Post", "Deliveries"].map((label) => (
            <span key={label} className="block py-[3px] text-ink-soft">
              {label}
            </span>
          ))}
          <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Clients</p>
          {CLIENTS.map((item) => (
            <span key={item.name} className="block py-[3px] text-ink-soft">
              {item.name}
            </span>
          ))}
          <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Internal</p>
          {["Admin", "Hiring"].map((label) => (
            <span key={label} className="block py-[3px] text-ink-soft">
              {label}
            </span>
          ))}
        </nav>
      </aside>

      <main className="relative min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 md:absolute md:top-11 md:right-11 md:z-10 md:border-0 md:p-0">
          <button type="button" className="inline-flex items-center gap-2 font-serif text-[19px] italic md:hidden" onClick={() => setMenuOpen(true)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            Workspace
          </button>
          <div className="flex items-center gap-2">
            <div className="relative inline-flex">
              <select className="absolute inset-0 cursor-pointer opacity-0" value={mode} aria-label="Data view" onChange={(event) => handleMode(event.target.value)}>
                <option value="normal">Normal ({SOURCE_ITEMS.length} jobs)</option>
                <option value="empty">Empty (0 jobs)</option>
                <option value="overloaded">Overloaded ({SOURCE_ITEMS.length * 5} jobs)</option>
              </select>
              <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
                {modeName} ({jobs.length} jobs)
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </div>
            <button type="button" className="inline-flex items-center gap-1.5 border border-rule px-2 py-1.5 text-[13px]" onClick={handleThemeChange}>
              {isDark ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" />
                </svg>
              )}
              {isDark ? "Light" : "Dark"}
            </button>
          </div>
        </div>
        <div className="px-4 py-6 md:px-11 md:pt-11 md:pb-16">
          <div>
            <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">All work</h1>
            <p className="mt-2 font-serif text-[16px] text-ink-soft italic">{formatToday(TODAY)}</p>
          </div>

          <section className="grid grid-cols-3 gap-3 py-5">
            <button type="button" className={`border-b-2 pb-2 text-left ${activeFilter === "all" ? "border-accent" : "border-transparent"}`} onClick={() => setActiveFilter("all")}>
              <span className="block font-serif text-[28px] leading-none md:text-[32px]">{matchedJobs.length}</span>
              <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">Total jobs</span>
            </button>
            <button type="button" className={`border-b-2 pb-2 text-left ${activeFilter === "overdue" ? "border-accent" : "border-transparent"}`} onClick={() => setActiveFilter("overdue")}>
              <span className="block font-serif text-[28px] leading-none text-overdue md:text-[32px]">{overdueCount}</span>
              <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">Overdue</span>
            </button>
            <button type="button" className={`border-b-2 pb-2 text-left ${activeFilter === "blocked" ? "border-accent" : "border-transparent"}`} onClick={() => setActiveFilter("blocked")}>
              <span className="block font-serif text-[28px] leading-none md:text-[32px]">{blockedCount}</span>
              <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">Blocked</span>
            </button>
          </section>

          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(([id, label, count]) => (
              <button
                key={id}
                type="button"
                className={`shrink-0 border-b-2 px-3 py-3 text-[13px] ${activeFilter === id ? "border-accent text-ink" : "border-transparent text-muted"}`}
                onClick={() => setActiveFilter(id)}
              >
                {label} <span className="ml-1.5 font-mono text-[11px]">{count}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <input className="w-full border border-rule bg-page px-2 py-1.5 text-[13px] text-ink" type="search" placeholder="Search jobs..." value={searchText} onChange={(event) => setSearchText(event.target.value)} />
            <div className="flex gap-2">
              <div className="relative inline-flex">
                <select className="absolute inset-0 cursor-pointer opacity-0" value={client} aria-label="Client" onChange={(event) => setClient(event.target.value)}>
                  <option value="all">All clients</option>
                  {CLIENTS.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
                  {clientName}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </div>
              <div className="relative inline-flex">
                <select className="absolute inset-0 cursor-pointer opacity-0" value={owner} aria-label="Owner" onChange={(event) => setOwner(event.target.value)}>
                  <option value="all">All owners</option>
                  {PEOPLE.map((person) => (
                    <option key={person.initials} value={person.initials}>
                      {person.name}
                    </option>
                  ))}
                </select>
                <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
                  {ownerName}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {filteredJobs.length === 0 ? <p className="py-8 font-serif text-[16px] text-ink-soft italic">No jobs found</p> : <JobList items={filteredJobs} />}
        </div>
      </main>
    </div>
  );
}
