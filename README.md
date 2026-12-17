# Frontend assignment: "What do I do first?"

All work is one screen for a person opening the tracker at 10am. It uses the 50 jobs in `data/`, across 5 clients. Names, clients, and brands are made up.

![The starting screen](docs/starting-screen.png)

## The 3 questions

1. **What is already late?** The Overdue count is at the top, in red. The Overdue tab lists those jobs, and late dates stay red in the list.
2. **What is blocked?** The Blocked count is beside Overdue. The Blocked tab lists those jobs, and blocked rows use a red mark.
3. **How much work is open?** Total jobs is the first number on the screen. The All tab shows that full list.

Those three numbers are counted from the jobs that match the current search, client, and owner. Clicking a number selects that tab.

## What I removed, grouped, and moved

**Removed.** The original list gave every job the same weight, so late and blocked work was buried. I took that flat list off the top of the screen. I also removed the full-width gray lines between the title, the counts, and the tabs, so the underline on the selected count or tab is the thing you notice.

**Grouped.** Total, Overdue, and Blocked sit together at the top, because those are the three answers. The other statuses (Due today, Urgent, In progress, Completed) are tabs under them, not separate lists, so you do not have to scroll through four groups to see one job. Search, client, and owner filter the same list and stack: choosing a client does not clear the owner or the tab. Client and owner sit side by side.

**Moved.** Id, brand, type, and priority are behind a click on the row. Title, client, status, owners, and due stay visible, so nothing from the data is dropped. Done jobs sort to the bottom. Earlier due dates come first. On a laptop, the data-view menu and the light/dark control sit on the right, level with All work. On a phone they sit in the top bar, and Workspace opens the sidebar over the page. The sidebar is a map of the studio. It does not filter the list. Client filtering is the client menu above the jobs.

No fields were added to the data.

## What the page does

- Laptop and phone layouts, and a light and dark theme. The choice is saved in the browser.
- Jobs, people, and clients are read from `data/work-items.json` and `data/people-and-clients.json`. Filters run on that data.
- The data-view menu has three states: Normal (50 jobs), Empty (no jobs), and Overloaded (each job copied five times, 250 jobs). Changing the view clears the filters.

## How I used AI

I decided the three questions, the layout, and which job details stay on the row. I used Cursor to speed up the React and Tailwind setup and to try changes, then kept or dropped them myself.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

## The data

- `data/work-items.json`: `today` (treated as the current date, 2026-11-20) and the 50 items. Each has `id`, `title`, `client`, `brand`, `type`, `status` (`todo`, `in_progress`, `client_review`, `blocked`, `done`), `priority` (`low`, `normal`, `high`, `urgent`), `owners` (initials), and `due` (YYYY-MM-DD).
- `data/people-and-clients.json`: who the initials belong to, and each client's brands.
