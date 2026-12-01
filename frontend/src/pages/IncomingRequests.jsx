import { useEffect, useState } from 'react';
import './IncomingRequests.css';

const API = 'http://localhost:3000/api/rental-approvals';

function IncomingRequests() {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');

  // TEMPORARY until Judy's login is ready
  const userId = localStorage.getItem('userId');

  const loadRequests = async () => {
    const res = await fetch(`${API}/incoming`, { headers: { 'x-user-id': userId } });
    const data = await res.json();
    if (res.ok) setRequests(data);
    else setMessage(data.message);
  };

  useEffect(() => { loadRequests(); }, []);

  const decide = async (id, action) => {
    const res = await fetch(`${API}/${id}/${action}`, {
      method: 'PATCH',
      headers: { 'x-user-id': userId }
    });
    const data = await res.json();
    setMessage(res.ok ? `Request ${data.status}` : data.message);
    loadRequests();
  };

  return (
    <div className="requests-page">
      <div className="requests-header">
        <h1>Incoming Requests</h1>
        <p>Review rental requests for your pieces.</p>
      </div>

      <div className="requests-content">
        {message && <p className="requests-message">{message}</p>}
        {requests.length === 0 && <p>No rental requests yet.</p>}

        {requests.map(r => (
          <div className="request-card" key={r._id}>
            <div>
              <h3>{r.listingId?.title}</h3>
              <p>Requested by: {r.renterId?.name}</p>
              <p>
                {new Date(r.startDate).toLocaleDateString()} →{' '}
                {new Date(r.endDate).toLocaleDateString()}
              </p>
              <p>Total: {r.totalPrice} EGP</p>
              <span className={`status ${r.status}`}>{r.status}</span>
            </div>

            {r.status === 'pending' && (
              <div className="request-actions">
                <button className="approve-btn" onClick={() => decide(r._id, 'approve')}>Approve</button>
                <button className="reject-btn" onClick={() => decide(r._id, 'reject')}>Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default IncomingRequests;