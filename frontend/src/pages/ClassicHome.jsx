import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ClassicHeader from '../components/ClassicHeader';
import LoginPanel from '../components/LoginPanel';

const ClassicHome = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSeekerLogin = async (email, password) => {
        try {
            await login(email, password);
            navigate('/jobs');
        } catch (err) {
            alert('Login failed: ' + (err.response?.data || 'Invalid credentials'));
        }
    };

    const handleCompanyLogin = async (email, password) => {
        try {
            await login(email, password);
            navigate('/post-job');
        } catch (err) {
            alert('Login failed: ' + (err.response?.data || 'Invalid credentials'));
        }
    };

    return (
        <div className="classic-container">
            <ClassicHeader />

            <div className="classic-search-box">
                <div className="classic-search-title">
                    Find Job / Company Here within a Second !!
                </div>
                <div className="classic-search-row">
                    <label>Degree :</label>
                    <select className="classic-form-select" style={{ width: '150px' }}>
                        <option>SELECT</option>
                        <option>B.Tech</option>
                        <option>M.Tech</option>
                        <option>MBA</option>
                        <option>BBA</option>
                    </select>
                    <button className="classic-btn classic-btn-small">Job</button>
                </div>
                <div className="classic-search-row">
                    <label>Skill :</label>
                    <select className="classic-form-select" style={{ width: '150px' }}>
                        <option>SELECT</option>
                        <option>Java</option>
                        <option>Python</option>
                        <option>React</option>
                        <option>Node.js</option>
                    </select>
                    <button className="classic-btn classic-btn-small">Resume</button>
                </div>
            </div>

            <div className="classic-three-column">
                {/* Left Column - Job Seeker */}
                <div>
                    <LoginPanel
                        title="Job Seeker Login Area"
                        userType="JobSeeker"
                        onLogin={handleSeekerLogin}
                        onRegisterClick={() => navigate('/register?role=ROLE_SEEKER')}
                        onForgotClick={() => alert('Password recovery not yet implemented')}
                    />

                    <div className="classic-panel" style={{ marginTop: '10px' }}>
                        <div className="classic-panel-header">Find Job by Category</div>
                        <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                            Categories coming soon...
                        </div>
                    </div>
                </div>

                {/* Center Column - Company Registration */}
                <div>
                    <div className="classic-panel">
                        <div className="classic-panel-header">New Company Registration</div>
                        <div style={{ padding: '20px', textAlign: 'center' }}>
                            <p>Register your company to post jobs and find talented candidates!</p>
                            <button
                                className="classic-btn"
                                onClick={() => navigate('/register-company')}
                            >
                                Register Company
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column - Company Login */}
                <div>
                    <LoginPanel
                        title="Company Login Area"
                        userType="Company"
                        onLogin={handleCompanyLogin}
                        onRegisterClick={() => navigate('/register-company')}
                        onForgotClick={() => alert('Password recovery not yet implemented')}
                    />

                    <div className="classic-panel" style={{ marginTop: '10px' }}>
                        <div className="classic-panel-header">Find Jobseeker by Category</div>
                        <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                            Categories coming soon...
                        </div>
                    </div>
                </div>
            </div>

            <div className="classic-footer">
                All the Rights Reserved © 2026
            </div>
        </div>
    );
};

export default ClassicHome;
