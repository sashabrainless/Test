import express from 'express';
import { normalizeTitle } from './validation.js';

export function createApp() {
  const app = express();
  const tasks = [];
  let nextId = 1;

  app.use(express.json());
  app.use(express.static('public'));

  app.get('/api/tasks', (req, res) => res.json(tasks));

  app.post('/api/tasks', (req, res) => {
    const title = normalizeTitle(req.body?.title);
    if (!title) return res.status(400).json({ error: 'invalid_title' });
    const task = { id: nextId++, title, done: false };
    tasks.push(task);
    res.status(201).json(task);
  });

  app.patch('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => String(t.id) === req.params.id);
    if (!task) return res.status(404).json({ error: 'not_found' });
    if (req.body?.done !== true)
      return res.status(400).json({ error: 'invalid_done' });
    task.done = true;
    res.json(task);
  });

  return app;
}