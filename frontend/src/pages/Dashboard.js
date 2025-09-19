import React, { useEffect, useState, useContext } from 'react';
import { getProjects, createProject } from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { token, logout } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const res = await getProjects(token);
      setProjects(res.data);
    } catch (err) {
      setError('Failed to fetch projects');
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createProject({ name, description }, token);
      setName('');
      setDescription('');
      fetchProjects();
    } catch (err) {
      setError('Failed to create project');
    }
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <button onClick={logout}>Logout</button>
      <form onSubmit={handleCreate} style={{marginTop:20}}>
        <input type="text" placeholder="Project Name" value={name} onChange={e => setName(e.target.value)} required />
        <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit">Create Project</button>
      </form>
      <h3>Your Projects</h3>
      {error && <p style={{color:'red'}}>{error}</p>}
      <ul>
        {projects.map(p => (
          <li key={p._id}>
            <span style={{cursor:'pointer',color:'blue'}} onClick={() => navigate(`/project/${p._id}`)}>{p.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
