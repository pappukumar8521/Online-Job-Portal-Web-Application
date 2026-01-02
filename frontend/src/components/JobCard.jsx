import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{job.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.split(',').map((skill, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">{skill.trim()}</span>
                ))}
            </div>
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-500">{job.location}</span>
                <Link to={`/job/${job.id}`} className="text-primary font-semibold hover:underline">View Details →</Link>
            </div>
        </div>
    );
};

export default JobCard;
