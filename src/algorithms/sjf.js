/* src/algorithms/sjf.js */
export const sjf = (processes) => {
    let solvedProcesses = [];
    let timeline = [];
    let readyQueue = [];
    let currentTime = 0;
    let unfinished = [...processes];

    while (unfinished.length > 0 || readyQueue.length > 0) {
        const arrived = unfinished.filter(p => p.at <= currentTime);
        readyQueue = [...readyQueue, ...arrived];
        unfinished = unfinished.filter(p => p.at > currentTime);

        if (readyQueue.length === 0) {
            const nextArrival = unfinished[0].at;
            timeline.push({ pid: null, start: currentTime, end: nextArrival });
            currentTime = nextArrival;
            continue;
        }

        readyQueue.sort((a, b) => a.bt - b.bt);
        const p = readyQueue.shift();

        const startTime = currentTime;
        const ct = startTime + p.bt;

        timeline.push({ pid: p.pid, start: startTime, end: ct });

        solvedProcesses.push({
            ...p,
            ct,
            tat: ct - p.at,
            wt: (ct - p.at) - p.bt,
            rt: startTime - p.at
        });

        currentTime = ct;
    }

    return { solvedProcesses, timeline };
};
