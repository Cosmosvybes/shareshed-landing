import React, { useState } from 'react';
import { addDoc } from 'firebase/firestore';
import { waitingListRef } from '../firebase/app.config';
import '../App.css';

const WaitingList = () => {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('farmer');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        try {
            await addDoc(waitingListRef, {
                email,
                role,
                timestamp: new Date(),
                source: 'web_landing'
            });
            setStatus('success');
            setEmail('');
        } catch (error) {
            console.error("Error adding to waiting list: ", error);
            setStatus('error');
            setErrorMessage(error.message);
        }
    };

    if (status === 'success') {
        return (
            <div className="waiting-list-success">
                <div className="success-icon">🎉</div>
                <h3>You're on the list!</h3>
                <p>Thanks for joining the ShareShed revolution. We'll be in touch soon.</p>
                <button
                    className="btn"
                    style={{ backgroundColor: 'white', color: 'var(--color-primary)', fontWeight: 'bold' }}
                    onClick={() => setStatus('idle')}
                >
                    Add another email
                </button>
            </div>
        );
    }

    return (
        <div className="waiting-list-container">
            <div className="waiting-list-header">
                <h3>Join the Waiting List</h3>
                <p>Be the first to know when we launch in your state.</p>
            </div>

            <form onSubmit={handleSubmit} className="waiting-list-form">
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        disabled={status === 'loading'}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="role">I am a...</label>
                    <select
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        disabled={status === 'loading'}
                    >
                        <option value="farmer">Farmer (I need equipment)</option>
                        <option value="owner">Equipment Owner (I have tractors)</option>
                        <option value="seed_supplier">Seed Supplier</option>
                        <option value="investor">Investor / Partner</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
                </button>

                {status === 'error' && (
                    <div className="error-msg" style={{ marginTop: '1rem', color: '#ff6b6b', fontSize: '0.875rem', textAlign: 'center' }}>
                        <p>Something went wrong.</p>
                        <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Error: {errorMessage || "Unknown error"}</p>
                    </div>
                )}
            </form>
        </div>
    );
};

export default WaitingList;
