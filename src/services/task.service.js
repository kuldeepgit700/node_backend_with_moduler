import Task from '../models/task.model.js';
import { NotFoundError, ForbiddenError } from '../errors/app-error.js';

export const createTask = async (userId, data) => {
  const task = await Task.create({ ...data, user: userId });
  return task;
};

export const listTasks = async (userId) => {
  return Task.find({ user: userId }).sort({ createdAt: -1 });
};

export const getTask = async (userId, taskId) => {
  const task = await Task.findById(taskId);
  if (!task) throw new NotFoundError('Task not found');
  if (task.user.toString() !== userId) throw new ForbiddenError('Not allowed');
  return task;
};

export const updateTask = async (userId, taskId, data) => {
  const task = await getTask(userId, taskId);
  Object.assign(task, data);
  await task.save();
  return task;
};

export const deleteTask = async (userId, taskId) => {
  const task = await getTask(userId, taskId);
  await task.remove();
  return true;
};
