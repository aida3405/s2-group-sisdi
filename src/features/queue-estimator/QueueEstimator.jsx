// Feature: Queue Estimator
// Owner: 2419452

function QueueEstimator({ waitTime, isOffline = false }) {
  const hasEstimate = Number.isFinite(waitTime);

  return (
    <div
      style={{
        display: "inline-block",
        backgroundColor: "#e0f2fe",
        color: "#0369a1",
        padding: "0.6rem 1rem",
        borderRadius: "12px",
        fontWeight: "600",
        marginBottom: "1rem",
        border: "1px solid #7dd3fc",
      }}
      role="status"
    >
      {hasEstimate
        ? `⏱ Estimated waiting time: About ${waitTime} minutes`
        : "⏱ Waiting time unavailable"}

      {isOffline && (
        <span
          style={{ display: "block", fontSize: "0.85rem", marginTop: "0.3rem" }}
        >
          Offline · Last saved estimate
        </span>
      )}
    </div>
  );
}

export default QueueEstimator;
