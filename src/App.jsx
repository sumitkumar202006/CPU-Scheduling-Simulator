/* src/App.jsx */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Activity, Trash2, Settings2, BarChart3, Volume2, VolumeX } from 'lucide-react';
import { fcfs } from './algorithms/fcfs';
import { sjf } from './algorithms/sjf';
import { roundRobin } from './algorithms/roundRobin';

import InputForm from './components/InputForm';
import ProcessTable from './components/ProcessTable';
import GanttChart from './components/GanttChart';
import CustomCursor from './components/CustomCursor';
import useSoundEngine from './utils/useSoundEngine';

function App() {
  const [processes, setProcesses] = useState([]);
  const [algo, setAlgo] = useState('FCFS');
  const [quantum, setQuantum] = useState(2);
  const [results, setResults] = useState({ solvedProcesses: [], timeline: [] });
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  const { playHover, playClick, playSuccess } = useSoundEngine(isSoundEnabled);

  // Global sound listeners
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const isClickable = e.target.closest('button, select, input, a');
      if (isClickable) playClick();
    };

    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('click', handleGlobalClick);
    };
  }, [playClick]);

  const runSimulation = () => {
    if (processes.length === 0) return;

    let output;
    if (algo === 'FCFS') output = fcfs(processes);
    else if (algo === 'SJF') output = sjf(processes);
    else if (algo === 'RR') output = roundRobin(processes, quantum);

    setResults(output);
    playSuccess();
  };

  const handleAlgoChange = (newAlgo) => {
    setAlgo(newAlgo);
    setResults({ solvedProcesses: [], timeline: [] });
  };

  const handleQuantumChange = (newQ) => {
    setQuantum(newQ);
    setResults({ solvedProcesses: [], timeline: [] });
  };

  const addProcess = (p) => {
    setProcesses([...processes, { ...p, pid: processes.length + 1 }]);
    setResults({ solvedProcesses: [], timeline: [] });
  };

  const clearProcesses = () => {
    if (window.confirm('Are you sure you want to clear all processes?')) {
      setProcesses([]);
      setResults({ solvedProcesses: [], timeline: [] });
    }
  };

  return (
    <div className="App">
      <CustomCursor />
      
      {/* Sound Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsSoundEnabled(!isSoundEnabled)}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--glass-border)',
          borderRadius: '50%',
          width: '45px',
          height: '45px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isSoundEnabled ? 'var(--electric-blue)' : 'var(--text-muted)',
          backdropFilter: 'blur(10px)'
        }}
      >
        {isSoundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </motion.button>

      {/* Background Decorations */}
      <div className="bg-glow bg-glow-coral" />
      <div className="bg-glow bg-glow-blue" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ padding: '40px 20px', maxWidth: '1400px', margin: '0 auto' }}
      >
        <header style={{ marginBottom: '60px', textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '10px' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <Cpu size={48} color="var(--neon-coral)" />
            </motion.div>
            <h1 style={{ fontSize: '3rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #ff4d4d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              CPU SCHEDULER
            </h1>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', letterSpacing: '0.1em' }}>
            NEXT-GEN SIMULATION ENGINE
          </p>

          <AnimatePresence>
            {processes.length > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={clearProcesses}
                style={{ 
                  marginTop: '20px', 
                  background: 'rgba(255, 77, 77, 0.1)', 
                  border: '1px solid var(--neon-coral)', 
                  color: 'var(--neon-coral)', 
                  padding: '8px 16px',
                  borderRadius: '30px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}
              >
                <Trash2 size={14} /> Clear Session
              </motion.button>
            )}
          </AnimatePresence>
        </header>

        <main className="main-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '30px' }}>
          {/* Left Column: Configuration */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card" 
            style={{ height: 'fit-content' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
              <Settings2 size={20} color="var(--neon-coral)" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>Engine Config</h3>
            </div>
            
            <InputForm
              onAdd={addProcess}
              onAlgoChange={handleAlgoChange}
              currentAlgo={algo}
              quantum={quantum}
              onQuantumChange={handleQuantumChange}
            />

            {processes.length > 0 && (
              <div style={{ marginTop: '24px', marginBottom: '8px' }}>
                <h4 style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending Queue ({processes.length})</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <AnimatePresence>
                    {processes.map(p => (
                      <motion.div
                        key={p.pid}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        style={{
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid var(--glass-highlight)',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '0.8rem',
                          color: 'var(--text-main)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span style={{ color: 'var(--neon-coral)', fontWeight: '800' }}>P{p.pid}</span>
                        <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>AT:{p.at} | BT:{p.bt}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {processes.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={runSimulation}
                style={{
                  width: '100%',
                  marginTop: '20px',
                  padding: '14px',
                  background: 'linear-gradient(135deg, var(--electric-blue) 0%, #00d2ff 100%)',
                  color: 'var(--space-black)',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: '800',
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  boxShadow: '0 4px 15px var(--electric-blue-glow)'
                }}
              >
                <Activity size={18} /> RUN SIMULATION
              </motion.button>
            )}
          </motion.div>

          {/* Right Column: Results */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                <Activity size={20} color="var(--electric-blue)" />
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>Process Analytics</h3>
              </div>

              {results.solvedProcesses.length > 0 ? (
                <ProcessTable results={results.solvedProcesses} />
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                  <Layers size={40} style={{ marginBottom: '15px', opacity: 0.5 }} />
                  <p>{processes.length > 0 ? "Click 'RUN SIMULATION' to analyze queue." : "Queue empty. Add processes to initialize engine."}</p>
                </div>
              )}
            </motion.div>

            {/* Gantt Chart Section */}
            <AnimatePresence>
              {results.timeline.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="glass-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                    <BarChart3 size={20} color="var(--neon-coral)" />
                    <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>Execution Timeline</h3>
                  </div>
                  <GanttChart timeline={results.timeline} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </motion.div>
    </div>
  );
}

export default App;


