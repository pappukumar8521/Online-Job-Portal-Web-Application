import React, { useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const PostJob = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        skills: '',
        location: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/jobs', formData);
            navigate('/');
        } catch (error) {
            alert('Failed to post job. Ensure you are a Recruiter.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="container mx-auto px-4 py-12 flex justify-center">
                <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl">
                    <h2 className="text-3xl font-bold mb-6 text-primary">Post a New Job</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input name="title" placeholder="Job Title" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary" required />
                        <textarea name="description" placeholder="Job Description" rows="4" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary" required />
                        <input name="skills" placeholder="Skills (comma separated)" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary" required />
                        <input name="location" placeholder="Location" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary" required />
                        <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition">Post Job</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PostJob;
