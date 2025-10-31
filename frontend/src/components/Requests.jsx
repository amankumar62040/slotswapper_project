import React, { useEffect, useState } from 'react';
import api from '../utils/api';
// import './Requests.css'; // optional if you have custom styles

export default function Requests() {
  const [requests, setRequests] = useState([]); // ✅ safe default
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRequests() {
      try {
        const res = await api.get('/swap/requests');
        // ✅ ensure backend returns array
        if (Array.isArray(res.data)) {
          setRequests(res.data);
        } else {
          setRequests([]);
        }
      } catch (err) {
        console.error('Error fetching requests:', err);
        setError('Failed to fetch requests');
      } finally {
        setLoading(false);
      }
    }

    fetchRequests();
  }, []);

  if (loading) return <p>Loading requests...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="requests-container">
      <h2>Swap Requests</h2>

      {requests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        <div className="requests-list">
          {requests.map((req) => (
            <div key={req._id} className="request-card">
              <h3>{req.eventTitle || 'Untitled Event'}</h3>
              <p><strong>Requested by:</strong> {req.requesterName || 'Unknown'}</p>
              <p><strong>Status:</strong> {req.status || 'Pending'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
