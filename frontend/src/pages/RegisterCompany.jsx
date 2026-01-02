import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ClassicHeader from '../components/ClassicHeader';

const RegisterCompany = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        companyName: '',
        address: '',
        city: '',
        pincode: '',
        contactPerson: '',
        mobile: '',
        type: '',
        detail: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        try {
            await register(formData.companyName, formData.email, formData.password, 'ROLE_RECRUITER');
            alert('Company registered successfully! Please login.');
            navigate('/');
        } catch (err) {
            alert('Registration failed: ' + (err.response?.data || 'Please try again'));
        }
    };

    return (
        <div className="classic-container">
            <ClassicHeader />

            <div className="classic-panel" style={{ maxWidth: '600px', margin: '20px auto' }}>
                <div className="classic-panel-header">New Company Registration</div>

                <form onSubmit={handleSubmit}>
                    <div className="classic-form-group">
                        <label className="classic-form-label">Company Name :</label>
                        <input
                            type="text"
                            name="companyName"
                            className="classic-form-input"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Address :</label>
                        <input
                            type="text"
                            name="address"
                            className="classic-form-input"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">City :</label>
                        <input
                            type="text"
                            name="city"
                            className="classic-form-input"
                            value={formData.city}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Pincode :</label>
                        <input
                            type="text"
                            name="pincode"
                            className="classic-form-input"
                            value={formData.pincode}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Contact Person :</label>
                        <input
                            type="text"
                            name="contactPerson"
                            className="classic-form-input"
                            value={formData.contactPerson}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Mobile :</label>
                        <input
                            type="tel"
                            name="mobile"
                            className="classic-form-input"
                            value={formData.mobile}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Type :</label>
                        <input
                            type="text"
                            name="type"
                            className="classic-form-input"
                            placeholder="e.g., IT, Manufacturing, Healthcare"
                            value={formData.type}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Detail :</label>
                        <textarea
                            name="detail"
                            className="classic-form-textarea"
                            value={formData.detail}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Email :</label>
                        <input
                            type="email"
                            name="email"
                            className="classic-form-input"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Password :</label>
                        <input
                            type="password"
                            name="password"
                            className="classic-form-input"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="classic-form-group">
                        <label className="classic-form-label">Confirm - Pass :</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="classic-form-input"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                        <button type="submit" className="classic-btn">Register</button>
                    </div>
                </form>
            </div>

            <div className="classic-footer">
                All the Rights Reserved © 2026
            </div>
        </div>
    );
};

export default RegisterCompany;
