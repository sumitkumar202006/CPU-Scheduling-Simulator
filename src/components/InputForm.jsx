/* src/components/InputForm.jsx */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, Clock, Hash, Zap } from 'lucide-react';

const InputForm = ({ onAdd, onAlgoChange, currentAlgo, quantum, onQuantumChange }) => {
    const [at, setAt] = useState('');
    const [bt, setBt] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (at === '' || bt === '') return;
        onAdd({ at: parseInt(at), bt: parseInt(bt) });
        setAt('');
        setBt('');
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 16px',
        background: 'rgba(255, 255, 255, 0.05)',
        color: 'white',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        outline: 'none',
        fontSize: '1rem'
    };

    const labelStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        marginBottom: '8px',
        color: 'var(--text-dim)',
        fontSize: '0.85rem',
        fontWeight: '500'
    };

    return (
        <div className="input-form">
            <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}><Zap size={14} /> Scheduling Algorithm</label>
                <select
                    value={currentAlgo}
                    onChange={(e) => onAlgoChange(e.target.value)}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                >
                    <option value="FCFS">First Come First Served (FCFS)</option>
                    <option value="SJF">Shortest Job First (SJF)</option>
                    <option value="RR">Round Robin (RR)</option>
                </select>
            </div>

            <AnimatePresence mode="wait">
                {currentAlgo === 'RR' && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ marginBottom: '24px', overflow: 'hidden' }}
                    >
                        <label style={labelStyle}><Hash size={14} /> Time Quantum</label>
                        <input
                            type="number"
                            min="1"
                            value={quantum}
                            onChange={(e) => onQuantumChange(parseInt(e.target.value) || 1)}
                            style={inputStyle}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                    <div>
                        <label style={labelStyle}><Clock size={14} /> Arrival Time</label>
                        <input
                            type="number"
                            min="0"
                            value={at}
                            onChange={(e) => setAt(e.target.value)}
                            placeholder="e.g. 0"
                            style={inputStyle}
                        />
                    </div>
                    <div>
                        <label style={labelStyle}><Zap size={14} /> Burst Time</label>
                        <input
                            type="number"
                            min="1"
                            value={bt}
                            onChange={(e) => setBt(e.target.value)}
                            placeholder="e.g. 5"
                            style={inputStyle}
                        />
                    </div>
                </div>
                
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    style={{ 
                        width: '100%', 
                        padding: '14px', 
                        background: 'var(--neon-coral)', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        letterSpacing: '0.05em',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        boxShadow: '0 4px 15px var(--neon-coral-glow)'
                    }}
                >
                    <PlusCircle size={18} /> ADD TO QUEUE
                </motion.button>
            </form>
        </div>
    );
};

export default InputForm;

