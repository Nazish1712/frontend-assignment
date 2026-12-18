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

// Create 5 copies of each job
function overloadedJobs(items) {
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

// Arrange jobs by earliest date
function sortByDate(jobs) {
  jobs.sort((a, b) => {
    if (a.due < b.due) return -1;
    if (a.due > b.due) return 1;

    return 0;
  });

  return jobs;
}

// Put completed jobs at the bottom
function completedLast(jobs) {
  const pending = [];
  const completed = [];

  jobs.forEach((job) => {
    if (job.status === "done") {
      completed.push(job);
    } else {
      pending.push(job);
    }
  });

  return [...pending, ...completed];
}

// Main function
export function jobsForMode(items, mode) {
  // Empty mode
  if (mode === "empty") {
    return [];
  }

  // Normal mode
  let jobs = [...items];

  // Overloaded mode
  if (mode === "overloaded") {
    jobs = overloadedJobs(items);
  }

  // Arrange the jobs
  jobs = sortByDate(jobs);
  jobs = completedLast(jobs);

  return jobs;
}