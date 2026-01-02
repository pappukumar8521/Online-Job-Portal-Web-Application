import React from 'react';
import { Link } from 'react-router-dom';

const ClassicHeader = () => {
    return (
        <>
            <div className="classic-header">
                <div className="classic-logo-container">
                    <div className="classic-logo-circles">
                        <div className="classic-logo-circle circle-j">J</div>
                        <div className="classic-logo-circle circle-p">P</div>
                        <div className="classic-logo-circle circle-s">S</div>
                    </div>
                    <h1 className="classic-title">
                        <span className="purple">Job </span>
                        <span className="purple">P</span>
                        <span className="green">o</span>
                        <span className="purple">rtal </span>
                        <span className="purple">S</span>
                        <span className="red">y</span>
                        <span className="purple">stem</span>
                    </h1>
                </div>
            </div>

            <nav className="classic-nav">
                <Link to="/" className="classic-nav-item">HOME</Link>
                <Link to="/jobseeker" className="classic-nav-item">JOBSEEKER</Link>
                <Link to="/register-company" className="classic-nav-item">NEW COMPANY</Link>
                <Link to="/admin" className="classic-nav-item">Admin Login</Link>
                <Link to="/feedback" className="classic-nav-item">FEED BACK</Link>
                <Link to="/contact" className="classic-nav-item">CONTACT US</Link>
            </nav>
        </>
    );
};

export default ClassicHeader;
