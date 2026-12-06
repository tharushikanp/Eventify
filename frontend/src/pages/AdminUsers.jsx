
import { useEffect, useMemo, useState } from 'react';
import {
  Users,
  Search,
  RefreshCw,
  Shield,
  User,
  CalendarDays,
  Trash2,
  Save,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react';

import {
  getAllUsers,
  updateUserRole,
  deleteUser
} from '../services/adminService';

import { useAuth } from '../context/AuthContext';
import './AdminUsers.css';

const AdminUsers = () => {
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState([]);
  const [roleChanges, setRoleChanges] = useState({});
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [processingId, setProcessingId] = useState(null);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadUsers = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError('');

      const response = await getAllUsers();

      setUsers(response.users || []);
      setRoleChanges({});
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.name?.toLowerCase().includes(searchValue) ||
        item.email?.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === 'all' || item.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const handleRoleChange = (id, role) => {
    setRoleChanges((previous) => ({
      ...previous,
      [id]: role
    }));
  };

  const handleUpdateRole = async (item) => {
    const newRole = roleChanges[item.id];

    if (!newRole || newRole === item.role) {
      return;
    }

    if (Number(currentUser?.id) === Number(item.id)) {
      setError('You cannot change your own role.');
      return;
    }

    try {
      setProcessingId(item.id);
      setError('');
      setMessage('');

      const response = await updateUserRole(item.id, newRole);

      setMessage(response.message || 'User role updated successfully.');

      await loadUsers();
    } catch (err) {
      setError(err.message || 'Failed to update user role.');
    } finally {
      setProcessingId(null);
    }
  };

  const handleDeleteUser = async (item) => {
    if (Number(currentUser?.id) === Number(item.id)) {
      setError('You cannot delete your own account.');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${item.name}?`
    );

    if (!confirmed) return;

    try {
      setProcessingId(item.id);
      setError('');
      setMessage('');

      const response = await deleteUser(item.id);

      setMessage(response.message || 'User deleted successfully.');

      await loadUsers();
    } catch (err) {
      setError(err.message || 'Failed to delete user.');
    } finally {
      setProcessingId(null);
    }
  };

  const getRoleIcon = (role) => {
    if (role === 'admin') return <Shield size={14} />;
    if (role === 'organizer') return <CalendarDays size={14} />;
    return <User size={14} />;
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const totalAdmins = users.filter((item) => item.role === 'admin').length;
  const totalOrganizers = users.filter((item) => item.role === 'organizer').length;
  const totalCustomers = users.filter((item) => item.role === 'user').length;

  return (
    <div className="admin-users-page">
      <div className="admin-users-container">

        {/* Header */}
        <div className="admin-users-header">
          <div>
            <span className="admin-users-eyebrow">ADMINISTRATION</span>
            <h1>User Management</h1>
            <p>Manage platform users, account roles and permissions.</p>
          </div>

          <button
            className="users-refresh-btn"
            onClick={() => loadUsers(true)}
            disabled={refreshing}
          >
            <RefreshCw
              size={17}
              className={refreshing ? 'users-spin' : ''}
            />
            Refresh
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className="users-message users-success">
            <CheckCircle size={18} />
            <span>{message}</span>
            <button onClick={() => setMessage('')}>
              <X size={17} />
            </button>
          </div>
        )}

        {error && (
          <div className="users-message users-error">
            <AlertCircle size={18} />
            <span>{error}</span>
            <button onClick={() => setError('')}>
              <X size={17} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="users-stats-grid">
          <div className="users-stat-card">
            <div className="users-stat-icon purple">
              <Users size={21} />
            </div>
            <div>
              <span>Total Users</span>
              <h2>{users.length}</h2>
            </div>
          </div>

          <div className="users-stat-card">
            <div className="users-stat-icon pink">
              <Shield size={21} />
            </div>
            <div>
              <span>Administrators</span>
              <h2>{totalAdmins}</h2>
            </div>
          </div>

          <div className="users-stat-card">
            <div className="users-stat-icon orange">
              <CalendarDays size={21} />
            </div>
            <div>
              <span>Organizers</span>
              <h2>{totalOrganizers}</h2>
            </div>
          </div>

          <div className="users-stat-card">
            <div className="users-stat-icon blue">
              <User size={21} />
            </div>
            <div>
              <span>Customers</span>
              <h2>{totalCustomers}</h2>
            </div>
          </div>
        </div>

        {/* User Table */}
        <div className="users-table-section">

          <div className="users-table-header">
            <div>
              <h2>All Platform Users</h2>
              <p>{filteredUsers.length} users found</p>
            </div>
          </div>

          {/* Filters */}
          <div className="users-filters">
            <div className="users-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="user">Customers</option>
              <option value="organizer">Organizers</option>
              <option value="admin">Admins</option>
            </select>
          </div>

          {loading ? (
            <div className="users-loading">
              <div className="users-loader"></div>
              <p>Loading users...</p>
            </div>
          ) : error && users.length === 0 ? (
            <div className="users-empty">
              <AlertCircle size={35} />
              <h3>Unable to load users</h3>
              <p>Please check your connection and try again.</p>
              <button onClick={() => loadUsers()}>
                Try Again
              </button>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="users-empty">
              <Users size={35} />
              <h3>No users found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          ) : (
            <div className="users-table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Current Role</th>
                    <th>Change Role</th>
                    <th>Joined Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((item) => {
                    const isCurrentUser =
                      Number(currentUser?.id) === Number(item.id);

                    const selectedRole =
                      roleChanges[item.id] ?? item.role;

                    const roleChanged = selectedRole !== item.role;

                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="users-user-info">
                            <div className="users-avatar">
                              {item.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <strong>{item.name}</strong>
                              {isCurrentUser && (
                                <span className="users-you-label">
                                  You
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="users-email">{item.email}</td>

                        <td>
                          <span className={`users-role-badge ${item.role}`}>
                            {getRoleIcon(item.role)}
                            {item.role}
                          </span>
                        </td>

                        <td>
                          <select
                            className="users-role-select"
                            value={selectedRole}
                            disabled={isCurrentUser || processingId === item.id}
                            onChange={(e) =>
                              handleRoleChange(item.id, e.target.value)
                            }
                          >
                            <option value="user">Customer</option>
                            <option value="organizer">Organizer</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>

                        <td className="users-date">
                          {formatDate(item.created_at)}
                        </td>

                        <td>
                          <div className="users-actions">
                            {roleChanged && !isCurrentUser && (
                              <button
                                className="users-save-btn"
                                title="Save role"
                                disabled={processingId === item.id}
                                onClick={() => handleUpdateRole(item)}
                              >
                                <Save size={16} />
                              </button>
                            )}

                            <button
                              className="users-delete-btn"
                              title={
                                isCurrentUser
                                  ? 'You cannot delete your own account'
                                  : 'Delete user'
                              }
                              disabled={isCurrentUser || processingId === item.id}
                              onClick={() => handleDeleteUser(item)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
