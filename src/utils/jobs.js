import { PEOPLE, TODAY } from "./constants.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const peopleByInitials = Object.fromEntries(PEOPLE.map((person) => [person.initials, person]));

export function isOverdue(item) {
  return item.status !== "done" && item.due < TODAY;
}

export function isDueToday(item) {
  return item.status !== "done" && item.due === TODAY;
}

export function formatToday(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[month - 1]} ${day}, ${year}`;
}

export function formatDue(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function ownerNames(item) {
  return item.owners.map((initials) => peopleByInitials[initials]?.name || initials).join(", ");
}

export function jobsForMode(items, mode) {
  if (mode === "empty") return [];
  if (mode === "normal") return items;

  const jobs = [];

  items.forEach((job) => {
    jobs.push(job);
    jobs.push({ ...job, id: job.id + "-2" });
    jobs.push({ ...job, id: job.id + "-3" });
    jobs.push({ ...job, id: job.id + "-4" });
    jobs.push({ ...job, id: job.id + "-5" });
  });

  return jobs;
}

export function compareJobs(a, b) {
  if (a.status === "done" && b.status !== "done") return 1;
  if (a.status !== "done" && b.status === "done") return -1;
  if (a.due < b.due) return -1;
  if (a.due > b.due) return 1;
  return 0;
}
