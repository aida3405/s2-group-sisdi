// Feature: Queue Estimator
// Owner: 2419452

function QueueEstimator({ waitTime }) {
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
    >
      ⏱ Estimated waiting time: About {waitTime} minutes
    </div>
  );
}

export default QueueEstimator;
