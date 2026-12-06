
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Users,
  UserRoundCog,
  CalendarDays,
  Ticket,
  CheckCircle2,
  Clock3,
  XCircle,
  Wallet,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
  Activity
} from 'lucide-react';

import { getAdminDashboard } from '../services/adminService';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getAdminDashboard();
      setDashboard(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString()}`;

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-loader"></div>
        <p>Preparing your dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-error">
        <XCircle size={35} />
        <h2>Unable to Load Dashboard</h2>
        <p>{error}</p>
        <button onClick={loadDashboard}>
          <RefreshCw size={17} /> Try Again
        </button>
      </div>
    );
  }

  const stats = dashboard.stats;

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'purple',
      description: 'Registered customers',
      link: '/admin/users'
    },
    {
      title: 'Organizers',
      value: stats.totalOrganizers,
      icon: UserRoundCog,
      color: 'blue',
      description: 'Event organizers',
      link: '/admin/users'
    },
    {
      title: 'Total Events',
      value: stats.totalEvents,
      icon: CalendarDays,
      color: 'cyan',
      description: 'Published events',
      link: '/organizer/events'
    },
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      icon: Ticket,
      color: 'pink',
      description: 'Platform bookings'
    },
    {
      title: 'Confirmed',
      value: stats.confirmedBookings,
      icon: CheckCircle2,
      color: 'green',
      description: 'Confirmed bookings'
    },
    {
      title: 'Pending',
      value: stats.pendingBookings,
      icon: Clock3,
      color: 'orange',
      description: 'Awaiting confirmation'
    },
    {
      title: 'Cancelled',
      value: stats.cancelledBookings,
      icon: XCircle,
      color: 'red',
      description: 'Cancelled bookings'
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: Wallet,
      color: 'gold',
      description: 'Completed payments'
    }
  ];

  return (
    <main className="admin-dashboard">
      <div className="admin-dashboard-inner">

        <header className="admin-welcome">
          <div className="admin-welcome-content">
            <div className="admin-welcome-label">
              <ShieldCheck size={15} />
              EVENTIFY ADMINISTRATION
            </div>

            <h1>
              Welcome back, <span>Admin.</span>
            </h1>

            <p>
              Here's what's happening across your Eventify platform.
              Manage your events, users and bookings from one place.
            </p>
          </div>

          <div className="admin-welcome-actions">
            <div className="admin-live-status">
              <span></span>
              System Overview
            </div>

            <button
              className="admin-refresh-btn"
              onClick={loadDashboard}
              disabled={loading}
            >
              <RefreshCw size={17} />
              Refresh Data
            </button>

            <Link
              to="/admin/users"
              className="admin-refresh-btn"
              style={{ textDecoration: 'none' }}
            >
              <Users size={17} />
              Manage Users
            </Link>
          </div>

          <div className="admin-hero-decoration">
            <div className="admin-hero-circle circle-one"></div>
            <div className="admin-hero-circle circle-two"></div>
            <Activity size={95} />
          </div>
        </header>

        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-kicker">PLATFORM ANALYTICS</span>
              <h2>Overview</h2>
              <p>Key statistics from your platform</p>
            </div>

            <div className="admin-overview-icon">
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="admin-stats-grid">
            {statCards.map((card) => {
              const Icon = card.icon;

              const cardContent = (
                <>
                  <div className="admin-stat-top">
                    <div className="admin-stat-icon">
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight size={17} className="admin-stat-arrow" />
                  </div>

                  <div className="admin-stat-info">
                    <p>{card.title}</p>
                    <h3>{card.value}</h3>
                    <span>{card.description}</span>
                  </div>
                </>
              );

              return card.link ? (
                <Link
                  to={card.link}
                  className={`admin-stat-card ${card.color} admin-stat-clickable`}
                  key={card.title}
                  title={`Go to ${card.title}`}
                >
                  {cardContent}
                </Link>
              ) : (
                <article
                  className={`admin-stat-card ${card.color}`}
                  key={card.title}
                >
                  {cardContent}
                </article>
              );
            })}
          </div>
        </section>

        <section className="admin-section admin-data-section">
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-kicker">LATEST ACTIVITY</span>
              <h2>Platform Activity</h2>
              <p>Recently registered users and event bookings</p>
            </div>
          </div>

          <div className="admin-tables-grid">

            <div className="admin-table-card">
              <div className="admin-table-heading">
                <div className="admin-table-heading-icon purple">
                  <Users size={19} />
                </div>

                <div>
                  <h3>Recent Users</h3>
                  <p>Latest registered accounts</p>
                </div>

                <span className="admin-table-count">
                  {dashboard.recentUsers.length}
                </span>
              </div>

              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Role</th>
                      <th>Account</th>
                    </tr>
                  </thead>

                  <tbody>
                    {dashboard.recentUsers.length > 0 ? (
                      dashboard.recentUsers.map((user) => (
                        <tr key={user.id}>
                          <td>
                            <div className="admin-user-cell">
                              <div className="admin-user-avatar">
                                {user.name?.charAt(0).toUpperCase()}
                              </div>

                              <div className="admin-user-details">
                                <strong>{user.name}</strong>
                                <span>{user.email}</span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span className={`admin-role ${user.role}`}>
                              {user.role}
                            </span>
                          </td>

                          <td>
                            <span className="admin-account-status">
                              <span></span>
                              Active
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="admin-empty">
                          No users available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <Link to="/admin/users" className="admin-view-all-link">
                View all users <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="admin-table-card">
              <div className="admin-table-heading">
                <div className="admin-table-heading-icon blue">
                  <Ticket size={19} />
                </div>

                <div>
                  <h3>Recent Bookings</h3>
                  <p>Latest event reservations</p>
                </div>

                <span className="admin-table-count">
                  {dashboard.recentBookings.length}
                </span>
              </div>

              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Event</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {dashboard.recentBookings.length > 0 ? (
                      dashboard.recentBookings.map((booking) => (
                        <tr key={booking.id}>
                          <td>
                            <div className="admin-user-details">
                              <strong>{booking.customer_name}</strong>
                              <span>{booking.customer_email}</span>
                            </div>
                          </td>

                          <td>
                            <div className="admin-booking-event">
                              <strong>{booking.event_title}</strong>
                              <span>{formatCurrency(booking.price)}</span>
                            </div>
                          </td>

                          <td>
                            <span className={`admin-status ${booking.status}`}>
                              {booking.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="admin-empty">
                          No bookings available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </section>

        <footer className="admin-dashboard-footer">
          <div>
            <ShieldCheck size={17} />
            <span>Eventify Admin Control Center</span>
          </div>

          <span>Manage your platform with confidence.</span>
        </footer>

      </div>
    </main>
  );
};

export default AdminDashboard;
