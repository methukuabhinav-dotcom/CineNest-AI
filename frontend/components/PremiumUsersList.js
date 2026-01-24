import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { API_URL } from '../config/api';

const PremiumUsersList = forwardRef(function PremiumUsersList({ selectedTier: propTier }, ref) {
  const [premiumUsers, setPremiumUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalUsers, setTotalUsers] = useState(0);
  const [selectedTier, setSelectedTier] = useState(propTier || 'Premium');
  const itemsPerPage = 10;

  // Sync propTier from parent (RevenueAnalytics)
  useEffect(() => {
    if (propTier && propTier !== selectedTier) {
      setSelectedTier(propTier);
      setCurrentPage(1);
    }
  }, [propTier]);


  useEffect(() => {
    fetchPremiumUsers(currentPage, selectedTier);
  }, [currentPage, selectedTier]);

  // Refresh premium users list every 5 seconds to detect changes automatically
  useEffect(() => {
    const interval = setInterval(() => {
      fetchPremiumUsers(currentPage, selectedTier);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentPage, selectedTier]);

  const fetchPremiumUsers = async (page, tier) => {
    try {
      setLoading(true);
      const url = `${API_URL}/analytics/premium-users?page=${page}&limit=${itemsPerPage}&tier=${tier}`;
      console.log('Fetching premium users from:', url);
      const response = await fetch(url);
      console.log('Response status:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('Premium users data received:', data);
        setPremiumUsers(data.users || []);
        setTotalUsers(data.total || 0);
        setTotalPages(Math.ceil((data.total || 0) / itemsPerPage));
      } else {
        console.log('API returned error status, using mock data');
        setMockPremiumUsers(page);
      }
    } catch (error) {
      console.error('Error fetching premium users:', error);
      setMockPremiumUsers(page);
    } finally {
      setLoading(false);
    }
  };

  const setMockPremiumUsers = (page) => {
    const mockUsers = [
      { _id: '1', username: 'john_cinema', email: 'john@example.com', subscription_plan: 'Yearly', created_at: '2025-01-15' },
      { _id: '2', username: 'sarah_movies', email: 'sarah@example.com', subscription_plan: 'Monthly', created_at: '2025-01-18' },
      { _id: '3', username: 'alex_film', email: 'alex@example.com', subscription_plan: 'Yearly', created_at: '2024-12-20' },
      { _id: '4', username: 'emma_watch', email: 'emma@example.com', subscription_plan: 'Monthly', created_at: '2025-01-10' },
      { _id: '5', username: 'mike_series', email: 'mike@example.com', subscription_plan: 'Yearly', created_at: '2024-11-30' },
      { _id: '6', username: 'lisa_ott', email: 'lisa@example.com', subscription_plan: 'Monthly', created_at: '2025-01-05' },
      { _id: '7', username: 'david_stream', email: 'david@example.com', subscription_plan: 'Yearly', created_at: '2024-10-15' },
      { _id: '8', username: 'nina_watch', email: 'nina@example.com', subscription_plan: 'Monthly', created_at: '2025-01-20' },
      { _id: '9', username: 'chris_films', email: 'chris@example.com', subscription_plan: 'Yearly', created_at: '2024-09-22' },
      { _id: '10', username: 'jessica_movies', email: 'jessica@example.com', subscription_plan: 'Monthly', created_at: '2025-01-12' },
      { _id: '11', username: 'robert_cinema', email: 'robert@example.com', subscription_plan: 'Yearly', created_at: '2024-08-10' },
      { _id: '12', username: 'sophia_watch', email: 'sophia@example.com', subscription_plan: 'Monthly', created_at: '2025-01-22' },
    ];

    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedUsers = mockUsers.slice(start, end);

    setPremiumUsers(paginatedUsers);
    setTotalUsers(mockUsers.length);
    setTotalPages(Math.ceil(mockUsers.length / itemsPerPage));
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const getPlanColor = (plan) => {
    const planLower = (plan || '').toLowerCase();
    if (planLower === 'yearly' || planLower === 'annual') {
      return '#10b981'; // Green
    } else if (planLower === 'monthly') {
      return '#3b82f6'; // Blue
    } else if (planLower === 'premium') {
      return '#f97316'; // Orange
    }
    return '#6b7280'; // Gray
  };

  const getPlanDisplay = (user) => {
    // Use subscription_tier if available, else fallback
    const tier = user.subscription_tier || user.subscription_plan || user.subscription_status || 'Premium';
    if (tier.toLowerCase() === 'basic') return 'Basic';
    if (tier.toLowerCase() === 'standard') return 'Standard';
    if (tier.toLowerCase() === 'premium') return 'Premium';
    return tier;
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  // Expose refreshUsers method to parent
  useImperativeHandle(ref, () => ({
    refreshUsers: () => {
      fetchPremiumUsers(currentPage, selectedTier);
    }
  }));

  return (
    <div className="premium-users-container">
      <div className="users-header">
        <h2 className="users-title">Members</h2>
        <span className="total-count">Total: {totalUsers} members</span>
      </div>

      {/* Subscription Tier Filters */}
      <div className="tier-filters" style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        {['Premium', 'Basic', 'Standard'].map(tier => (
          <button
            key={tier}
            className={`tier-btn${selectedTier === tier ? ' active' : ''}`}
            onClick={() => { setSelectedTier(tier); setCurrentPage(1); }}
          >
            {tier}
          </button>
        ))}
      </div>
      <style jsx>{`
        .tier-filters {
          margin-bottom: 1rem;
        }
        .tier-btn {
          background: #1a1a1a;
          color: #fff;
          border: 1px solid #2a2a2a;
          padding: 0.5rem 1.2rem;
          border-radius: 6px;
          font-weight: 500;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .tier-btn.active, .tier-btn:hover {
          background: #3b82f6;
          color: #fff;
          border-color: #3b82f6;
        }
      `}</style>

      {loading && premiumUsers.length === 0 ? (
        <div className="loading-state">Loading premium users...</div>
      ) : premiumUsers.length === 0 ? (
        <div className="empty-state">No premium users found</div>
      ) : (
        <>
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Plan Type</th>
                  <th>Member Since</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {premiumUsers.map((user, index) => (
                  <tr key={user._id || index} className="table-row">
                    <td className="username-cell">
                      <div className="user-avatar">{user.username?.charAt(0).toUpperCase()}</div>
                      <span>{user.username}</span>
                    </td>
                    <td className="email-cell">{user.email}</td>
                    <td className="plan-cell">
                      <span className="plan-badge" style={{ backgroundColor: `${getPlanColor(getPlanDisplay(user))}20`, color: getPlanColor(getPlanDisplay(user)) }}>
                        {getPlanDisplay(user)}
                      </span>
                    </td>
                    <td className="date-cell">{formatDate(user.created_at)}</td>
                    <td className="status-cell">
                      <span className="status-badge active">{user.account_status || 'Active'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="pagination-container">
            <button 
              className="pagination-btn"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              ← Previous
            </button>

            <div className="page-info">
              Page <span className="current-page">{currentPage}</span> of <span className="total-pages">{totalPages}</span>
              <span className="items-info">({(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, totalUsers)} of {totalUsers})</span>
            </div>

            <button 
              className="pagination-btn"
              onClick={handleNextPage}
              disabled={currentPage >= totalPages}
            >
              Next →
            </button>
          </div>
        </>
      )}

      <style jsx>{`
        .premium-users-container {
          background: #0f0f0f;
          padding: 1.5rem;
          border-radius: 12px;
          border: 1px solid #1a1a1a;
          margin-top: 2rem;
        }

        .users-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #1a1a1a;
        }

        .users-title {
          color: #fff;
          font-size: 1.3rem;
          font-weight: 600;
          margin: 0;
        }

        .total-count {
          color: #999;
          font-size: 0.95rem;
        }

        .users-table-wrapper {
          overflow-x: auto;
          margin-bottom: 1.5rem;
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
          color: #fff;
        }

        .users-table thead {
          background: #1a1a1a;
        }

        .users-table th {
          padding: 1rem;
          text-align: left;
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #999;
          border-bottom: 1px solid #2a2a2a;
        }

        .table-row {
          border-bottom: 1px solid #1a1a1a;
          transition: background-color 0.2s ease;
        }

        .table-row:hover {
          background-color: #1a1a1a;
        }

        .table-row td {
          padding: 1rem;
          font-size: 0.95rem;
        }

        .username-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.95rem;
          flex-shrink: 0;
        }

        .email-cell {
          color: #ccc;
        }

        .plan-cell {
          font-weight: 500;
        }

        .plan-badge {
          padding: 0.4rem 0.75rem;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .date-cell {
          color: #999;
          font-size: 0.9rem;
        }

        .status-cell {
          text-align: center;
        }

        .status-badge {
          padding: 0.4rem 0.75rem;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          background: #10b98120;
          color: #10b981;
        }

        .pagination-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1.5rem;
          border-top: 1px solid #1a1a1a;
        }

        .pagination-btn {
          background: #1a1a1a;
          color: #fff;
          border: 1px solid #2a2a2a;
          padding: 0.6rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .pagination-btn:hover:not(:disabled) {
          background: #2a2a2a;
          border-color: #3a3a3a;
        }

        .pagination-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .page-info {
          color: #999;
          font-size: 0.95rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .current-page {
          color: #fff;
          font-weight: 600;
        }

        .total-pages {
          color: #fff;
          font-weight: 600;
        }

        .items-info {
          color: #666;
          font-size: 0.85rem;
          margin-left: 0.5rem;
        }

        .loading-state,
        .empty-state {
          padding: 2rem;
          text-align: center;
          color: #999;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .premium-users-container {
            padding: 1rem;
          }

          .users-table {
            font-size: 0.85rem;
          }

          .table-row td {
            padding: 0.75rem;
          }

          .users-table th {
            padding: 0.75rem;
          }

          .pagination-container {
            flex-direction: column;
            gap: 1rem;
          }

          .username-cell {
            flex-direction: column;
          }

          .user-avatar {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>
    </div>
  );
});

export default PremiumUsersList;
