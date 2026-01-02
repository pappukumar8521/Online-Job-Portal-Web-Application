import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import JobCard from '../components/JobCard';

const Home = () => {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await api.get('/jobs');
                setJobs(response.data);
            } catch (error) {
                console.error('Error fetching jobs:', error);
            }
        };
        fetchJobs();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="bg-primary text-white py-20 px-4 text-center bg-gradient-to-br from-primary to-purple-600">
                <h1 className="text-5xl font-extrabold mb-4">Find Your Dream Job</h1>
                <p className="text-xl opacity-90">Thousands of jobs waiting for you to apply.</p>
            </div>

            <div className="container mx-auto px-4 py-12">
                <h2 className="text-3xl font-bold mb-8 text-gray-800 border-l-4 border-secondary pl-4">Latest Openings</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map(job => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
                {jobs.length === 0 && <p className="text-center text-gray-500 text-lg">No jobs posted yet.</p>}
            </div>
        </div>
    );
};

export default Home;
