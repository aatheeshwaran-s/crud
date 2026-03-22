import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { deleteUserById, fetchUsers } from '../api/auth';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        const loadUsers = async () => {
            if (!user?.token) {
                setLoading(false);
                return;
            }

            try {
                setError(null);
                const data = await fetchUsers(user.token);
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadUsers();
    }, [user?.token]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleDelete = async (userId) => {
        if (!user?.token) {
            return;
        }

        try {
            setDeletingId(userId);
            setError(null);
            await deleteUserById(userId, user.token);
            setUsers((currentUsers) => currentUsers.filter((listedUser) => listedUser._id !== userId));

            if (userId === user._id) {
                logout();
                navigate('/login');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-sm mx-auto" style={{ maxWidth: '900px' }}>
                <div className="card-body p-5">
                    <h1 className="text-primary mb-4">Dashboard</h1>

                    <div className="bg-light p-4 rounded border mb-4">
                        <h2 className="h4 mb-3">
                            Welcome back <span className="text-primary fw-bold">{user?.username || 'User'}</span>!
                        </h2>
                        <p className="mb-1 text-dark">You have successfully logged into your account. You can now access your dashboard and explore all available features. If you have any questions or need assistance, feel free to reach out at any time.</p>
                        {user?.createdAt && (
                            <p className="small text-muted mb-1 fw-medium">Member since: {new Date(user.createdAt).toLocaleDateString()}</p>
                        )}
                        <p className="small text-muted mb-0">Your secure auth token has been verified.</p>
                    </div>

                    <div className="border rounded p-4 mb-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div>
                                <h2 className="h4 mb-1">Added Items</h2>
                                <p className="text-muted mb-0">All registered users are listed here.</p>
                            </div>
                            <span className="badge text-bg-primary fs-6">{users.length}</span>
                        </div>

                        {error && <div className="alert alert-danger py-2">{error}</div>}

                        {loading ? (
                            <p className="text-muted mb-0">Loading items...</p>
                        ) : !error && users.length === 0 ? (
                            <p className="text-muted mb-0">No items have been added yet.</p>
                        ) : !error ? (
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col">Username</th>
                                            <th scope="col">Created</th>
                                            <th scope="col" className="text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((listedUser) => (
                                            <tr key={listedUser._id}>
                                                <td className="fw-medium">
                                                    {listedUser.username || 'Unnamed user'}
                                                    {listedUser._id === user?._id && (
                                                        <span className="badge text-bg-secondary ms-2">You</span>
                                                    )}
                                                </td>
                                                <td>{new Date(listedUser.createdAt).toLocaleDateString()}</td>
                                                <td className="text-end">
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-danger btn-sm"
                                                        onClick={() => handleDelete(listedUser._id)}
                                                        disabled={deletingId === listedUser._id}
                                                    >
                                                        {deletingId === listedUser._id ? 'Deleting...' : 'Delete'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : null}
                    </div>

                    <button onClick={handleLogout} className="btn btn-danger px-4">
                        Log out securely
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
