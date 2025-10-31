import React, { useEffect, useState, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard(){
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({});
  const { user } = useContext(AuthContext);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data);
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(()=>{ fetchEvents(); }, []);

  const createEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/events', { ...form, status: 'BUSY' });
      setForm({});
      fetchEvents();
    } catch(err) {
      alert('Create failed');
    }
  };

  const toggleSwappable = async (ev) => {
    try {
      const newStatus = ev.status === 'SWAPPABLE' ? 'BUSY' : 'SWAPPABLE';
      await api.put(`/events/${ev._id}`, { status: newStatus });
      fetchEvents();
    } catch(err) {
      alert('Update failed');
    }
  };

  return (
    <div>
      <h2>Dashboard {user?.name ? `- ${user.name}` : ''}</h2>
      <form onSubmit={createEvent}>
        <input placeholder="title" value={form.title||''} onChange={e=>setForm({...form,title:e.target.value})} />
        <input type="datetime-local" value={form.startTime||''} onChange={e=>setForm({...form,startTime:e.target.value})} />
        <input type="datetime-local" value={form.endTime||''} onChange={e=>setForm({...form,endTime:e.target.value})} />
        <button>Create Events</button>
      </form>

      <h3>Your event</h3>
      <ul>
        {events.map(ev => (
          <li key={ev._id}>
            <b>{ev.title}</b> — {new Date(ev.startTime).toLocaleString()} to {new Date(ev.endTime).toLocaleString()} — <i>{ev.status}</i>
            <button onClick={()=>toggleSwappable(ev)} style={{marginLeft:8}}>{ev.status==='SWAPPABLE'? 'Unmark' : 'Make Swappable'}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
