import workData from "../../data/work-items.json";
import directory from "../../data/people-and-clients.json";

export const TODAY = workData.today;
export const SOURCE_ITEMS = workData.items;
export const PEOPLE = directory.people;
export const CLIENTS = directory.clients;

export const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};
