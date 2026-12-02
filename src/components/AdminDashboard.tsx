import { useState, useEffect } from 'react';
import './AdminDashboard.css';
import { X, Edit3, LogOut, Check, Clock3 } from 'lucide-react';

type PendingTestimonial = {
  id: number;
  name: string;
  email: string;
  content: string;
  submittedAt: string;
};

const AdminDashboard = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [pendingTestimonials, setPendingTestimonials] = useState<PendingTestimonial[]>([]);
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewingId, setReviewingId] = useState<number | null>(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem('portfolio_admin') === 'true';
    setIsAdmin(loggedIn);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isAdmin) return;

    fetch('http://localhost:3001/api/admin/testimonials')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load pending testimonials.');
        return response.json();
      })
      .then((items: PendingTestimonial[]) => {
        setPendingTestimonials(items);
        setReviewMessage('');
      })
      .catch(() => setReviewMessage('Review queue is available while the portfolio API is running locally.'));
  }, [isOpen, isAdmin]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Asad_12905') { // Simple hardcoded password for now
      localStorage.setItem('portfolio_admin', 'true');
      setIsAdmin(true);
      window.location.reload(); // Refresh to show edit buttons
    } else {
      alert('Wrong password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('portfolio_admin');
    setIsAdmin(false);
    window.location.reload();
  };

  const handleTestimonialReview = async (id: number, decision: 'approve' | 'reject') => {
    setReviewingId(id);
    setReviewMessage('');
    try {
      const response = await fetch(`http://localhost:3001/api/admin/testimonials/${id}/${decision}`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Could not update testimonial.');
      setPendingTestimonials((items) => items.filter((item) => item.id !== id));
      if (decision === 'approve') {
        window.dispatchEvent(new Event('portfolio-testimonials-updated'));
      }
    } catch {
      setReviewMessage('Could not update this testimonial. Check that the portfolio API is running.');
    } finally {
      setReviewingId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="admin-overlay">
      <div className={`admin-modal animate-scale-in ${isAdmin ? 'admin-modal--reviews' : ''}`}>
        <button className="admin-close" onClick={onClose}><X size={24} /></button>
        
        {!isAdmin ? (
          <div className="admin-login">
            <h2 className="admin-title">Owner Login</h2>
            <form onSubmit={handleLogin}>
              <input 
                type="password" 
                className="admin-input" 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="submit" className="btn-coral w-full">Login</button>
            </form>
          </div>
        ) : (
          <div className="admin-panel">
            <h2 className="admin-title">Admin Dashboard</h2>
            <p className="admin-status">Logged in as Owner</p>

            <section className="admin-testimonial-reviews" aria-labelledby="pending-testimonials-title">
              <h3 id="pending-testimonials-title"><Clock3 size={18} /> Testimonials awaiting approval ({pendingTestimonials.length})</h3>
              {reviewMessage && <p className="admin-review-message">{reviewMessage}</p>}
              {pendingTestimonials.length === 0 && !reviewMessage && (
                <p className="admin-review-empty">No testimonials are waiting for review.</p>
              )}
              {pendingTestimonials.map((testimonial) => (
                <article className="admin-pending-testimonial" key={testimonial.id}>
                  <div className="admin-pending-testimonial__meta">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.email}</span>
                    <time dateTime={testimonial.submittedAt}>{new Date(testimonial.submittedAt).toLocaleString()}</time>
                  </div>
                  <p>{testimonial.content}</p>
                  <div className="admin-pending-testimonial__actions">
                    <button
                      className="admin-action-btn admin-action-btn--approve"
                      onClick={() => handleTestimonialReview(testimonial.id, 'approve')}
                      disabled={reviewingId !== null}
                    >
                      <Check size={16} /> Approve and publish
                    </button>
                    <button
                      className="admin-action-btn admin-action-btn--danger"
                      onClick={() => handleTestimonialReview(testimonial.id, 'reject')}
                      disabled={reviewingId !== null}
                    >
                      <X size={16} /> Reject
                    </button>
                  </div>
                </article>
              ))}
            </section>
            
            <div className="admin-actions">
              <button className="admin-action-btn" onClick={onClose}>
                <Edit3 size={20} /> Enable Editing
              </button>
              <button className="admin-action-btn admin-action-btn--danger" onClick={handleLogout}>
                <LogOut size={20} /> Logout
              </button>
            </div>
            
            <div className="admin-tip">
              Tip: When editing is enabled, hover over sections to see edit controls.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
