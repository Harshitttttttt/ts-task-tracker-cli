import fs from "fs";
import type { Task } from "./types.js";

const FILE = "tasks.json";

export function loadTasks(): Task[] {
  if (!fs.existsSync(FILE)) {
    return [];
  }

  const data = fs.readFileSync(FILE, "utf-8");

  return JSON.parse(data);
}

export function saveTasks(tasks: Task[]) {
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}
