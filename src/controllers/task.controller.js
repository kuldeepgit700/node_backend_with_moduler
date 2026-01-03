import * as taskService from '../services/task.service.js';

export const create = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.user.id, req.body);
    res.status(201).json(task);
  } catch (err) { next(err); }
};

export const list = async (req, res, next) => {
  try {
    const tasks = await taskService.listTasks(req.user.id);
    res.json(tasks);
  } catch (err) { next(err); }
};

export const update = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(req.user.id, req.params.id, req.body);
    res.json(task);
  } catch (err) { next(err); }
};

export const remove = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.user.id, req.params.id);
    res.json({ success: true });
  } catch (err) { next(err); }
};
