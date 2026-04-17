/* src/algorithms/fcfs.js */
export const fcfs = (processes) => {
    const sortedProcesses = [...processes].sort((a, b) => {
        if (a.at !== b.at) return a.at - b.at;
        return a.pid - b.pid;
    });

    let currentTime = 0;
    let timeline = [];

    const solvedProcesses = sortedProcesses.map((p) => {
        const startTime = Math.max(currentTime, p.at);

        // If there's a gap between currentTime and process arrival, record IDLE time
        if (startTime > currentTime) {
            timeline.push({ pid: null, start: currentTime, end: startTime });
        }

        const ct = startTime + p.bt;
        const tat = ct - p.at;
        const wt = tat - p.bt;

        // Record the process execution in the timeline
        timeline.push({ pid: p.pid, start: startTime, end: ct });

        currentTime = ct;

        return { ...p, ct, tat, wt, rt: wt };
    });

    return { solvedProcesses, timeline };
};
