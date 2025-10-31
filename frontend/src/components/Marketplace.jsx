import React, { useEffect, useState } from 'react';
import api from '../utils/api';

export default function Marketplace(){
  const [slots, setSlots] = useState([]);
  const [mySwappable, setMySwappable] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetch = async () => {
    try {
      const [a,b] = await Promise.all([api.get('/swappable-slots'), api.get('/events')]);
      setSlots(a.data);
      setMySwappable(b.data.filter(ev => ev.status === 'SWAPPABLE'));
    } catch(err) {
      console.error(err);
    }
  };
  useEffect(()=>{ fetch(); }, []);

  const requestSwap = async (theirSlotId, mySlotId) => {
    try {
      await api.post('/swap-request', { mySlotId, theirSlotId });
      alert('Request sent');
      fetch();
    } catch(err) {
      alert(err.response?.data?.error || 'Request failed');
    }
  };

  return (
    <div>
      <h2>Marketplace</h2>
      <div style={{display:'flex', gap:16}}>
        <div style={{flex:1}}>
          <h4>Available slots</h4>
          <ul>
            {slots.map(s => (
              <li key={s._id}>
                <b>{s.title}</b> — {new Date(s.startTime).toLocaleString()} by {s.owner?.name}
                <button onClick={()=>setSelected(s)} style={{marginLeft:8}}>Request Swap</button>
              </li>
            ))}
          </ul>
        </div>
        <div style={{flex:1}}>
          <h4>Your swappable slots</h4>
          <ul>
            {mySwappable.map(m => (
              <li key={m._id}><b>{m.title}</b> — {new Date(m.startTime).toLocaleString()}</li>
            ))}
          </ul>
        </div>
      </div>

      {selected &&
        <div style={{marginTop:16, padding:12, border:'1px solid #ddd', borderRadius:6}}>
          <h4>Request swap for: {selected.title} ({new Date(selected.startTime).toLocaleString()})</h4>
          <select id="myslot">
            {mySwappable.map(o => <option key={o._id} value={o._id}>{o.title} - {new Date(o.startTime).toLocaleString()}</option>)}
          </select>
          <div style={{marginTop:8}}>
            <button onClick={()=>{
              const sel = document.getElementById('myslot');
              const mySlotId = sel.value;
              requestSwap(selected._id, mySlotId);
              setSelected(null);
            }}>Send Request</button>
            <button onClick={()=>setSelected(null)} style={{marginLeft:8}}>Cancel</button>
          </div>
        </div>
      }
    </div>
  );
}
