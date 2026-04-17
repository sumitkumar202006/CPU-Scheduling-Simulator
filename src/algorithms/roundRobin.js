/* src/algorithms/roundRobin.js */
export const roundRobin = (processes, quantum) => {
    let solvedProcesses = [];
    let timeline = [];
    let readyQueue = [];
    let currentTime = 0;
    let state = [...processes]
        .sort((a, b) => a.at - b.at)
        .map(p => ({ ...p, remainingTime: p.bt, firstResponse: -1 }));

    while (state.length > 0 || readyQueue.length > 0) {
        while (state.length > 0 && state[0].at <= currentTime) {
            readyQueue.push(state.shift());
        }

        if (readyQueue.length === 0) {
            const nextArrival = state[0].at;
            timeline.push({ pid: null, start: currentTime, end: nextArrival });
            currentTime = nextArrival;
            continue;
        }

        let p = readyQueue.shift();
        if (p.firstResponse === -1) p.firstResponse = currentTime;

        const executionTime = Math.min(p.remainingTime, quantum);
        const startTime = currentTime;

        timeline.push({ pid: p.pid, start: startTime, end: startTime + executionTime });

        currentTime += executionTime;
        p.remainingTime -= executionTime;

        while (state.length > 0 && state[0].at <= currentTime) {
            readyQueue.push(state.shift());
        }

        if (p.remainingTime === 0) {
            const ct = currentTime;
            const tat = ct - p.at;
            solvedProcesses.push({
                ...p,
                ct,
                tat,
                wt: tat - p.bt,
                rt: p.firstResponse - p.at
            });
        } else {
            readyQueue.push(p);
        }
    }

    return { solvedProcesses, timeline };
};
