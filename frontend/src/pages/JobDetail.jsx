import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/AuthContext';

const JobDetail = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        api.get(`/jobs/${id}`).then(res => setJob(res.data));
    }, [id]);

    const handleApply = async () => {
        try {
            await api.post(`/jobs/apply/${id}`);
            alert('Applied Successfully!');
        } catch (err) {
            alert(err.response?.data || 'Failed to apply');
        }
    };

    if (!job) return <div>Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="container mx-auto px-4 py-12">
                <div className="bg-white p-8 rounded-xl shadow-lg border-t-8 border-secondary">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">{job.title}</h1>
                    <div className="flex items-center text-gray-500 mb-6">
                        <span className="mr-6">📍 {job.location}</span>
                        <span>🕒 Posted recently</span>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-xl font-semibold mb-2">Description</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</p>
                    </div>
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold mb-2">Skills Required</h3>
                        <div className="flex flex-wrap gap-2">
                            {job.skills.split(',').map((skill, idx) => (
                                <span key={idx} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-md">{skill.trim()}</span>
                            ))}
                        </div>
                    </div>

                    {user?.role === 'ROLE_SEEKER' && (
                        <button onClick={handleApply} className="bg-secondary text-white px-8 py-3 rounded-lg font-bold hover:bg-pink-600 transition shadow-lg transform hover:scale-105">
                            Apply Now
                        </button>
                    )}
                    {(!user || user.role !== 'ROLE_SEEKER') && (
                        <div className="text-gray-500 italic">Login as a Job Seeker to apply.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
