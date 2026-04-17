/* src/components/GanttChart.jsx */
import React from 'react';
import { motion } from 'framer-motion';

const GanttChart = ({ timeline }) => {
    if (!timeline || timeline.length === 0) return null;

    return (
        <div style={{ overflowX: 'auto', padding: '20px 0', marginTop: '10px', scrollbarWidth: 'thin' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', minWidth: 'min-content', paddingBottom: '10px' }}>
                {timeline.map((block, index) => {
                    const duration = block.end - block.start;
                    const isIdle = block.pid === null;

                    return (
                        <div key={index} style={{ display: 'flex', flexDirection: 'column' }}>
                            {/* Execution Block */}
                            <motion.div
                                initial={{ opacity: 0, scaleX: 0 }}
                                animate={{ opacity: 1, scaleX: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                                style={{
                                    width: `${duration * 60}px`, // Increased scale for better visibility
                                    height: '60px',
                                    background: isIdle 
                                        ? 'transparent' 
                                        : 'linear-gradient(135deg, var(--neon-coral) 0%, #ff7676 100%)',
                                    border: isIdle 
                                        ? '2px dashed var(--text-muted)' 
                                        : '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: isIdle ? 'var(--text-muted)' : 'white',
                                    fontWeight: '800',
                                    fontSize: '1rem',
                                    marginRight: '4px',
                                    position: 'relative',
                                    transformOrigin: 'left',
                                    boxShadow: isIdle ? 'none' : '0 4px 15px rgba(255, 77, 77, 0.2)'
                                }}
                            >
                                <span style={{ textShadow: isIdle ? 'none' : '0 2px 4px rgba(0,0,0,0.3)' }}>
                                    {!isIdle && `P${block.pid}`}
                                    {isIdle && 'IDLE'}
                                </span>
                            </motion.div>

                            {/* Time Axis */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', paddingRight: '4px' }}>
                                <motion.span 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.1 + 0.3 }}
                                    style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '600', fontFamily: 'monospace' }}
                                >
                                    {block.start}
                                </motion.span>
                                {index === timeline.length - 1 && (
                                    <motion.span 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: (index + 1) * 0.1 + 0.3 }}
                                        style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '600', fontFamily: 'monospace' }}
                                    >
                                        {block.end}
                                    </motion.span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default GanttChart;

