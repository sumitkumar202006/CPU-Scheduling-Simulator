/* src/components/ProcessTable.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import { Timer, Clock4 } from 'lucide-react';

const ProcessTable = ({ results }) => {
    if (results.length === 0) return null;

    // Calculate Averages
    const avgWt = (results.reduce((sum, p) => sum + p.wt, 0) / results.length).toFixed(2);
    const avgTat = (results.reduce((sum, p) => sum + p.tat, 0) / results.length).toFixed(2);

    return (
        <div style={{ marginTop: '10px' }}>
            <div style={{ overflowX: 'auto' }}>
                <table className="custom-table" style={{ color: 'white' }}>
                    <thead>
                        <tr>
                            <th>PID</th>
                            <th>Arrival</th>
                            <th>Burst</th>
                            <th>Exit</th>
                            <th>TAT</th>
                            <th>Wait</th>
                            <th>Resp</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.map((p, index) => (
                            <motion.tr
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                key={p.pid}
                            >
                                <td style={{ color: 'var(--neon-coral)', fontWeight: '700' }}>P{p.pid}</td>
                                <td>{p.at}ms</td>
                                <td>{p.bt}ms</td>
                                <td>{p.ct}ms</td>
                                <td style={{ color: 'var(--electric-blue)' }}>{p.tat}ms</td>
                                <td style={{ color: 'var(--neon-coral)' }}>{p.wt}ms</td>
                                <td>{p.rt}ms</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Average Metrics Cards */}
            <div className="metrics-container" style={{ display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="glass-card" 
                    style={{ flex: '1 1 300px', padding: '20px', background: 'rgba(77, 238, 225, 0.05)', border: '1px solid rgba(77, 238, 225, 0.1)' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dim)', marginBottom: '10px' }}>
                        <Clock4 size={14} color="var(--electric-blue)" />
                        <span style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Avg. Turnaround</span>
                    </div>
                    <h2 style={{ margin: 0, fontSize: '2rem', color: 'var(--electric-blue)', fontWeight: '800' }}>{avgTat}<small style={{ fontSize: '0.8rem', marginLeft: '2px', opacity: 0.7 }}>ms</small></h2>
                </motion.div>
                
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="glass-card" 
                    style={{ flex: '1 1 300px', padding: '20px', background: 'rgba(255, 77, 77, 0.05)', border: '1px solid rgba(255, 77, 77, 0.1)' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dim)', marginBottom: '10px' }}>
                        <Timer size={14} color="var(--neon-coral)" />
                        <span style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Avg. Waiting Time</span>
                    </div>
                    <h2 style={{ margin: 0, fontSize: '2rem', color: 'var(--neon-coral)', fontWeight: '800' }}>{avgWt}<small style={{ fontSize: '0.8rem', marginLeft: '2px', opacity: 0.7 }}>ms</small></h2>
                </motion.div>
            </div>

        </div>
    );
};

export default ProcessTable;

