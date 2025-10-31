import React, { useState, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      login(res.data);
      nav('/');
    } catch(err) {
      alert(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div><input placeholder="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <div><input type="password" placeholder="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <button>Login</button>
      </form>
    </div>
  );
}
