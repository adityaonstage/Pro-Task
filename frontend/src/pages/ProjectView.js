import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectById, getTasks, createTask, updateTaskStatus, updateTask, deleteTask, deleteProject } from '../api';
import { AuthContext } from '../context/AuthContext';

const columns = ['To-Do', 'In-Progress', 'Done'];

const ProjectView = () => {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', dueDate: '', priority: 'Low', status: 'To-Do' });
  const [error, setError] = useState('');

  const fetchProject = async () => {
    try {
      const res = await getProjectById(id, token);
      setProject(res.data);
    } catch {
      setError('Failed to fetch project');
    }
  };
  const fetchTasks = async () => {
    try {
      const res = await getTasks(id, token);
      setTasks(res.data);
    } catch {
      setError('Failed to fetch tasks');
    }
  };
  useEffect(() => {
    fetchProject();
    fetchTasks();
    // eslint-disable-next-line
  }, [id]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask(id, newTask, token);
      setNewTask({ title: '', description: '', dueDate: '', priority: 'Low', status: 'To-Do' });
      fetchTasks();
    } catch {
      setError('Failed to create task');
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await updateTaskStatus(taskId, { status }, token);
      fetchTasks();
    } catch {
      setError('Failed to update status');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId, token);
      fetchTasks();
    } catch {
      setError('Failed to delete task');
    }
  };

  const handleDeleteProject = async () => {
    try {
      await deleteProject(id, token);
      window.location.href = '/dashboard';
    } catch {
      setError('Failed to delete project');
    }
  };

  return (
    <div className="container">
      <button onClick={() => navigate('/dashboard')} style={{marginBottom: 10}}>
        Back to Projects
      </button>
      <h2>Project: {project?.name}</h2>
      <button onClick={handleDeleteProject} style={{color:'red'}}>Delete Project</button>
      <p>{project?.description}</p>
      <form onSubmit={handleCreateTask} style={{marginTop:20}}>
        <input type="text" placeholder="Task Title" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} required />
        <input type="text" placeholder="Description" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} />
        <input type="date" value={newTask.dueDate} onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} />
        <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
      <div style={{display:'flex',gap:20,marginTop:30}}>
        {columns.map(col => (
          <div key={col} style={{flex:1}}>
            <h3>{col}</h3>
            {tasks.filter(t => t.status === col).map(task => (
              <div key={task._id} style={{border:'1px solid #ccc',margin:'10px 0',padding:10}}>
                <b>{task.title}</b>
                <p>{task.description}</p>
                <p>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}</p>
                <p>Priority: {task.priority}</p>
                <select value={task.status} onChange={e => handleStatusChange(task._id, e.target.value)}>
                  {columns.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                <button onClick={() => handleDeleteTask(task._id)} style={{color:'red'}}>Delete</button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectView;
