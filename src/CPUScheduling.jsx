import React, { useMemo, useState } from "react";
import PageLayout from "./components/PageLayout.jsx";

export default function CPUSchedulingPage() {
  const [processName, setProcessName] = useState("");
  const [burstTime, setBurstTime] = useState("");
  const [queue, setQueue] = useState([]);
  const [previousQueue, setPreviousQueue] = useState(null);
  const [error, setError] = useState("");

  const enrichedQueue = useMemo(() => {
    let elapsed = 0;
    return queue.map((job) => {
      const waiting = elapsed;
      elapsed += job.burst;
      return {
        ...job,
        waiting,
        completion: elapsed,
      };
    });
  }, [queue]);

  const averages = useMemo(() => {
    if (!enrichedQueue.length) {
      return { waiting: 0, turnaround: 0 };
    }
    const totalWaiting = enrichedQueue.reduce((sum, job) => sum + job.waiting, 0);
    const totalTurn = enrichedQueue.reduce(
      (sum, job) => sum + (job.waiting + job.burst),
      0
    );
    return {
      waiting: (totalWaiting / enrichedQueue.length).toFixed(2),
      turnaround: (totalTurn / enrichedQueue.length).toFixed(2),
    };
  }, [enrichedQueue]);

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmedName = processName.trim();
    const parsedBurst = Number(burstTime);

    if (!trimmedName || parsedBurst <= 0 || Number.isNaN(parsedBurst)) {
      setError("Provide a unique process name and a burst time greater than 0.");
      return;
    }

    if (queue.some((job) => job.name.toLowerCase() === trimmedName.toLowerCase())) {
      setError("Process names must be unique.");
      return;
    }

    setQueue((prev) => [...prev, { name: trimmedName, burst: parsedBurst }]);
    setProcessName("");
    setBurstTime("");
    setError("");
    setPreviousQueue(null);
  };

  const handleReset = () => {
    if (!queue.length) return;
    setPreviousQueue(queue);
    setQueue([]);
    setError("");
  };

  const handleRemove = (name) => {
    setQueue((prev) => prev.filter((job) => job.name !== name));
    setPreviousQueue(null);
  };

  const handleUndo = () => {
    if (!previousQueue?.length) return;
    setQueue(previousQueue);
    setPreviousQueue(null);
  };

  return (
    <PageLayout activePath="/cpu-scheduling">
      <div className="scheduling-card">
        <p className="eyebrow">CPU Scheduling</p>
        <h1>First-Come, First-Serve Queue Builder</h1>
        <p className="lede">
          Enter each process name with its burst time to simulate FCFS execution. Burst
          time is measured in milliseconds or abstract units. Add processes in the order
          they arrive to see waiting and completion times update automatically.
        </p>

        <form className="scheduler-form" onSubmit={handleAdd}>
          <label className="input-field">
            <span>Process Name</span>
            <input
              type="text"
              placeholder="e.g., P1"
              value={processName}
              onChange={(event) => setProcessName(event.target.value)}
            />
          </label>
          <label className="input-field">
            <span>Burst Time</span>
            <input
              type="number"
              placeholder="e.g., 5"
              min="1"
              value={burstTime}
              onChange={(event) => setBurstTime(event.target.value)}
            />
          </label>
          <button type="submit" className="primary-btn">
            Add to Queue
          </button>
        </form>
        {error ? <p className="form-error">{error}</p> : null}

        <div className="queue-header">
          <div>
            <h2>Ready Queue</h2>
            <p>{queue.length || "No"} process(es) in FCFS order</p>
          </div>
          {queue.length ? (
            <button className="ghost-btn" type="button" onClick={handleReset}>
              Clear Queue
            </button>
          ) : null}
        </div>

        {previousQueue?.length ? (
          <div className="undo-banner">
            <span>Queue cleared. Want it back?</span>
            <button type="button" className="ghost-btn" onClick={handleUndo}>
              Undo Clear
            </button>
          </div>
        ) : null}

        <div className="queue-table">
          <div className="table-row table-head">
            <span>Process</span>
            <span>Burst</span>
            <span>Waiting</span>
            <span>Completion</span>
            <span>Action</span>
          </div>
          {enrichedQueue.length ? (
            enrichedQueue.map((job) => (
              <div key={job.name} className="table-row">
                <span>{job.name}</span>
                <span>{job.burst}</span>
                <span>{job.waiting}</span>
                <span>{job.completion}</span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleRemove(job.name)}
                  aria-label={`Remove ${job.name}`}
                >
                  ✕
                </button>
              </div>
            ))
          ) : (
            <p className="empty-state">Add processes to visualize the timeline.</p>
          )}
        </div>

        {enrichedQueue.length ? (
          <div className="metrics">
            <div>
              <span>Average Waiting Time</span>
              <strong>{averages.waiting}</strong>
            </div>
            <div>
              <span>Average Turnaround</span>
              <strong>{averages.turnaround}</strong>
            </div>
            <div>
              <span>Total Burst Time</span>
              <strong>
                {enrichedQueue.reduce((sum, job) => sum + job.burst, 0)} units
              </strong>
            </div>
          </div>
        ) : null}
      </div>
    </PageLayout>
  );
}

