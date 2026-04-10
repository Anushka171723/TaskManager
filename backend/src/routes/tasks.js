const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const dataDirectoryPath = path.join(__dirname, '..', 'data');
const dataFilePath = path.join(dataDirectoryPath, 'tasks.json');

const loadTasksFromFile = () => {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return [];
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const parsed = JSON.parse(fileContents);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const persistTasks = (tasks) => {
  fs.mkdirSync(dataDirectoryPath, { recursive: true });
  fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2), 'utf8');
};

const tasks = loadTasksFromFile();
let nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;

router.get('/', (_req, res) => {
  res.status(200).json(tasks);
});

router.post('/', (req, res) => {
  const { title } = req.body;

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }

  const task = {
    id: nextId,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  nextId += 1;
  tasks.push(task);
  persistTasks(tasks);

  return res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const taskId = Number.parseInt(req.params.id, 10);
  const { title } = req.body;

  if (Number.isNaN(taskId)) {
    return res.status(400).json({ error: 'id must be a number' });
  }

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.title = title.trim();
  persistTasks(tasks);
  return res.status(200).json(task);
});

router.patch('/:id', (req, res) => {
  const taskId = Number.parseInt(req.params.id, 10);

  if (Number.isNaN(taskId)) {
    return res.status(400).json({ error: 'id must be a number' });
  }

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = !task.completed;
  persistTasks(tasks);
  return res.status(200).json(task);
});

router.delete('/:id', (req, res) => {
  const taskId = Number.parseInt(req.params.id, 10);

  if (Number.isNaN(taskId)) {
    return res.status(400).json({ error: 'id must be a number' });
  }

  const taskIndex = tasks.findIndex((item) => item.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(taskIndex, 1);
  persistTasks(tasks);
  return res.status(204).send();
});

module.exports = router;
