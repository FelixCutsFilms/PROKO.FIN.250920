export const timerWorkerCode = `
  let timers = new Map();
  let lastTick = performance.now();
  let interval = null;

  function updateTimers() {
    const now = performance.now();
    const elapsed = (now - lastTick) / 1000;
    lastTick = now;

    let anyRunning = false;
    timers.forEach((timer, id) => {
      if (timer.isRunning && !timer.completed) {
        anyRunning = true;
        timer.timeLeft -= elapsed;
        timer.totalTimeSpent += elapsed;
      }
    });

    if (anyRunning) {
      self.postMessage({
        type: 'tick',
        timers: Array.from(timers.entries()).map(([id, timer]) => ({
          id,
          timeLeft: Math.round(timer.timeLeft),
          totalTimeSpent: Math.round(timer.totalTimeSpent)
        }))
      });
    }
  }

  self.onmessage = function(e) {
    const { type, payload } = e.data;

    switch (type) {
      case 'start':
        timers.set(payload.id, {
          timeLeft: payload.timeLeft,
          timerDuration: payload.timerDuration,
          isRunning: true,
          completed: false,
          totalTimeSpent: payload.totalTimeSpent || 0
        });
        
        if (!interval) {
          lastTick = performance.now();
          interval = setInterval(updateTimers, 100);
        }
        break;

      case 'pause':
        if (timers.has(payload.id)) {
          const timer = timers.get(payload.id);
          timer.isRunning = false;
          timers.set(payload.id, timer);
        }
        break;

      case 'complete':
        if (timers.has(payload.id)) {
          const timer = timers.get(payload.id);
          timer.completed = true;
          timer.isRunning = false;
          timers.set(payload.id, timer);
        }
        break;

      case 'reset':
        if (timers.has(payload.id)) {
          const timer = timers.get(payload.id);
          timer.timeLeft = timer.timerDuration;
          timer.isRunning = false;
          timer.completed = false;
          timer.totalTimeSpent = 0;
          timers.set(payload.id, timer);
        }
        break;

      case 'stop':
        if (interval) {
          clearInterval(interval);
          interval = null;
        }
        timers.clear();
        break;
    }
  };
`;