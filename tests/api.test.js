import { beforeEach, describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';

let app;
beforeEach(() => { app = createApp(); });

describe('Tasks API', () => {
  it('starts empty', async () => {
    const res = await request(app).get('/api/tasks').expect(200);
    expect(res.body).toEqual([]);
  });

  it('creates and lists a task', async () => {
    const res = await request(app).post('/api/tasks')
      .send({ title: 'HTML' }).expect(201);
    expect(res.body).toEqual({ id: 1, title: 'HTML', done: false });
    const list = await request(app).get('/api/tasks').expect(200);
    expect(list.body).toEqual([res.body]);
  });

  it('rejects invalid title', async () => {
    await request(app).post('/api/tasks').send({ title: 'ab' }).expect(400);
    const list = await request(app).get('/api/tasks');
    expect(list.body).toEqual([]);
  });

  it('completes a task', async () => {
    await request(app).post('/api/tasks').send({ title: 'HTML' }).expect(201);
    const res = await request(app).patch('/api/tasks/1')
      .send({ done: true }).expect(200);
    expect(res.body.done).toBe(true);
  });

  it('returns 404 for missing task', async () => {
    await request(app).patch('/api/tasks/999').send({ done: true }).expect(404);
  });

  it('rejects PATCH with done: false and keeps task unchanged', async () => {
    const created = await request(app).post('/api/tasks')
      .send({ title: 'HTML' }).expect(201);

    const res = await request(app).patch(`/api/tasks/${created.body.id}`)
      .send({ done: false }).expect(400);
    expect(res.body).toEqual({ error: 'invalid_done' });

    const list = await request(app).get('/api/tasks').expect(200);
    expect(list.body).toEqual([{ id: 1, title: 'HTML', done: false }]);
  });
});