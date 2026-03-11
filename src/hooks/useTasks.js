import { useState, useCallback } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });

  // Fetch tasks with optional filters
  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await api.get('/tasks', { params });
      setTasks(data.data);
      setSummary(data.summary);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a task
  const createTask = useCallback(async (taskData) => {
    const { data } = await api.post('/tasks', taskData);
    setTasks((prev) => [data.data, ...prev]);
    setSummary((prev) => ({
      ...prev,
      total: prev.total + 1,
      pending: taskData.status === 'completed' ? prev.pending : prev.pending + 1,
      completed: taskData.status === 'completed' ? prev.completed + 1 : prev.completed,
    }));
    toast.success('Task created!');
    return data.data;
  }, []);

  // Update a task
  const updateTask = useCallback(async (id, updates) => {
    const { data } = await api.put(`/tasks/${id}`, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.data : t)));
    toast.success('Task updated!');
    return data.data;
  }, []);

  // Toggle status
  const toggleTask = useCallback(async (id) => {
    const { data } = await api.patch(`/tasks/${id}/toggle`);
    const updated = data.data;
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    setSummary((prev) => {
      const wasPending = updated.status === 'completed'; // just became completed
      return {
        ...prev,
        pending: wasPending ? prev.pending - 1 : prev.pending + 1,
        completed: wasPending ? prev.completed + 1 : prev.completed - 1,
      };
    });
    toast.success(data.message);
    return updated;
  }, []);

  // Delete a task
  const deleteTask = useCallback(async (id) => {
    const task = tasks.find((t) => t._id === id);
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
    setSummary((prev) => ({
      ...prev,
      total: prev.total - 1,
      pending: task?.status === 'pending' ? prev.pending - 1 : prev.pending,
      completed: task?.status === 'completed' ? prev.completed - 1 : prev.completed,
    }));
    toast.success('Task deleted.');
  }, [tasks]);

  return { tasks, summary, loading, pagination, fetchTasks, createTask, updateTask, toggleTask, deleteTask };
};
