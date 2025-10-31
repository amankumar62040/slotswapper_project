import React, { useState, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/signup', form);
      login(res.data);
      nav('/');
    } catch(err) {
      alert(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={submit}>
        <div><input placeholder="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
        <div><input placeholder="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <div><input type="password" placeholder="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <button>Sign Up</button>
      </form>
    </div>
  );
}
