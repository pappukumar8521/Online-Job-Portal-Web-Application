import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-gradient-to-r from-primary to-secondary p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-white text-2xl font-bold tracking-wide">
                    JobPortal
                </Link>
                <div className="space-x-4">
                    <Link to="/" className="text-white hover:text-gray-200 transition">Jobs</Link>
                    {user ? (
                        <>
                            {user.role === 'ROLE_RECRUITER' && (
                                <Link to="/post-job" className="text-white hover:text-gray-200 transition">Post Job</Link>
                            )}
                            <button onClick={handleLogout} className="text-white hover:text-gray-200 transition font-semibold">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-white hover:text-gray-200 transition">Login</Link>
                            <Link to="/register" className="bg-white text-primary px-4 py-2 rounded-full font-bold hover:bg-gray-100 transition">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
