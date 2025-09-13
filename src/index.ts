#!/usr/bin/env node
import { loadTasks, saveTasks } from "./storage.js";
import type { Task } from "./types.js";

const args = process.argv.slice(2);
const command = args[0];
const param = args[1];

switch (command) {
  case "add": {
    const title = args.slice(1).join(" ");
    if (!title) {
      console.log("Please provide a task title");
      process.exit(1);
    }

    const tasks = loadTasks();
    if (!tasks) {
      console.log(`Tasks not found bruh`);
      break;
    }

    const newTask: Task = {
      id:
        tasks.length && tasks[tasks.length - 1]
          ? tasks[tasks.length - 1]!.id + 1
          : 1,
      title,
      done: false,
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    saveTasks(tasks);
    console.log(`Task added: ${title}`);
    break;
  }

  case "list": {
    const tasks = loadTasks();

    if (tasks.length === 0) {
      console.log("No tasks found");
      break;
    }

    for (const task of tasks) {
      console.log(
        `${task.done ? "👌" : "👎"} [${task.id}] ${task.title} (created ${
          task.createdAt
        })`
      );
    }
    break;
  }

  case "done": {
    if (!param) {
      console.log(`Please provide a Task ID`);
      break;
    }

    const id = Number(param);
    const tasks = loadTasks();
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      console.log(`Task does not exist`);
      break;
    }

    task.done = true;
    saveTasks(tasks);
    console.log(`Task marked as done: ${task.title}`);
    break;
  }

  case "delete": {
    if (!param) {
      console.log(`Please provide a Task ID`);
      break;
    }

    const id = Number(param);
    let tasks = loadTasks();
    const before = tasks.length;
    tasks = tasks.filter((task) => task.id !== id);

    if (tasks.length === before) {
      console.log(`Task not found`);
      break;
    }

    saveTasks(tasks);
    console.log(`Task Deleted: ${id}`);
    break;
  }

  default: {
    console.log("Usage:");
    console.log("  task add <title>     Add a task");
    console.log("  task list            List tasks");
    console.log("  task done <id>       Mark task as done");
    console.log("  task delete <id>     Delete a task");
    break;
  }
}
