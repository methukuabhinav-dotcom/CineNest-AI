import { useState, useEffect, useRef } from 'react';
import AdminStatCard from './AdminStatCard';
import PremiumUsersList from './PremiumUsersList';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { API_URL } from '../config/api';

export default function RevenueAnalytics() {
  const [revenueData, setRevenueData] = useState({
    totalRevenue: 0,
    premiumRevenue: 0,
    repeatedUsersPercentage: 0,
    newUsersPercentage: 0,
    yearlyPlanMembers: 0,
    monthlyPlanMembers: 0,
    monthlyRevenue: 0,
    yearlyRevenue: 0,
    monthlyRevenueChart: [],
    yearlyRevenueChart: [],
    // planDistribution: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState('Premium');
  const usersListRef = useRef();

  // Expose a refresh method to child
  const handleUserPlanUpdate = () => {
    // Call refresh on PremiumUsersList
    if (usersListRef.current && typeof usersListRef.current.refreshUsers === 'function') {
      usersListRef.current.refreshUsers();
    }
  };

  useEffect(() => {
    fetchRevenueData();
  }, []);

  const fetchRevenueData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/analytics/revenue`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setRevenueData(data);
      } else {
        console.log('Revenue data unavailable, using mock data');
        setRevenueData(getMockRevenueData());
      }
    } catch (error) {
      console.error('Error fetching revenue data:', error);
      setRevenueData(getMockRevenueData());
    } finally {
      setLoading(false);
    }
  };

  const getMockRevenueData = () => {
    return {
      totalRevenue: 145200,
      premiumRevenue: 145200,
      repeatedUsersPercentage: 62.5,
      newUsersPercentage: 37.5,
      yearlyPlanMembers: 345,
      monthlyPlanMembers: 628,
      monthlyRevenue: 23450,
      yearlyRevenue: 121750,
      monthlyRevenueChart: [
        { month: 'Jan', revenue: 18500 },
        { month: 'Feb', revenue: 21200 },
        { month: 'Mar', revenue: 19800 },
        { month: 'Apr', revenue: 23450 },
        { month: 'May', revenue: 22100 },
        { month: 'Jun', revenue: 25600 },
        { month: 'Jul', revenue: 24300 },
        { month: 'Aug', revenue: 26100 },
      ],
      yearlyRevenueChart: [
        { year: '2023', revenue: 42300 },
        { year: '2024', revenue: 79200 },
        { year: '2025', revenue: 145200 },
      ],
      planDistribution: [
        { name: 'Monthly Plan', value: 628, color: '#3b82f6' },
        { name: 'Yearly Plan', value: 345, color: '#10b981' }
      ]
    };
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  if (loading) {
    return <div className="text-center py-8">Loading revenue data...</div>;
  }

  return (
    <div className="revenue-analytics">
      {/* KPI Cards */}
      <div className="kpi-grid">
        <AdminStatCard
          title="Total Premium Revenue"
          value={formatCurrency(revenueData.premiumRevenue)}
          trend="up"
          trendValue="12.5%"
          icon="💰"
          color="#10b981"
        />
        <AdminStatCard
          title="Repeated Users"
          value={`${revenueData.repeatedUsersPercentage}%`}
          trend="up"
          trendValue="5.2%"
          icon="🔁"
          color="#f59e0b"
        />
        <AdminStatCard
          title="New Users"
          value={`${revenueData.newUsersPercentage}%`}
          trend="up"
          trendValue="3.1%"
          icon="👤"
          color="#3b82f6"
        />
        <AdminStatCard
          title="Yearly Plan Members"
          value={revenueData.yearlyPlanMembers}
          trend="up"
          trendValue="8.3%"
          icon="📅"
          color="#8b5cf6"
        />
        <AdminStatCard
          title="Monthly Plan Members"
          value={revenueData.monthlyPlanMembers}
          trend="up"
          trendValue="15.2%"
          icon="📆"
          color="#ec4899"
        />
        <AdminStatCard
          title="Monthly Revenue"
          value={formatCurrency(revenueData.monthlyRevenue)}
          trend="up"
          trendValue="10.8%"
          icon="📊"
          color="#06b6d4"
        />
        <AdminStatCard
          title="Yearly Revenue"
          value={formatCurrency(revenueData.yearlyRevenue)}
          trend="up"
          trendValue="24.3%"
          icon="🎯"
          color="#f97316"
        />
        <AdminStatCard
          title="Total Members"
          value={revenueData.yearlyPlanMembers + revenueData.monthlyPlanMembers}
          trend="up"
          trendValue="11.5%"
          icon="👥"
          color="#06b6d4"
        />
      </div>

      {/* Charts */}
      <div className="charts-container">
        {/* Monthly Revenue Chart */}
        <div className="chart-wrapper">
          <h3 className="chart-title">Monthly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={revenueData.monthlyRevenueChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip 
                formatter={(value) => formatCurrency(value)}
                contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #1a1a1a' }}
              />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Yearly Revenue Chart */}
        <div className="chart-wrapper">
          <h3 className="chart-title">Yearly Revenue Growth</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={revenueData.yearlyRevenueChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="year" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip 
                formatter={(value) => formatCurrency(value)}
                contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #1a1a1a' }}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <style jsx>{`
        .revenue-analytics {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .charts-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
          gap: 2rem;
        }

        .chart-wrapper {
          background: #0f0f0f;
          padding: 1.5rem;
          border-radius: 12px;
          border: 1px solid #1a1a1a;
        }

        .chart-wrapper.pie-chart {
          grid-column: 1 / -1;
          max-width: 600px;
          margin: 0 auto;
          width: 100%;
        }

        .chart-title {
          color: #fff;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          margin-top: 0;
        }

        .tier-filters {
          margin-bottom: 1.5rem;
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

        @media (max-width: 1024px) {
          .charts-container {
            grid-template-columns: 1fr;
          }

          .kpi-grid {
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .kpi-grid {
            grid-template-columns: 1fr;
          }

          .chart-wrapper {
            padding: 1rem;
          }
        }
      `}</style>

      {/* Premium Users List */}
      <PremiumUsersList ref={usersListRef} selectedTier={selectedTier} />
    </div>
  );
}
