// Feature: Queue Estimator
// Owner: 2419452

function QueueEstimator({ waitTime }) {
  return (
    <span
      style={{
        backgroundColor: "#fff3cd",
        color: "#856404",
        padding: "0.4rem 0.8rem",
        borderRadius: "999px",
        fontWeight: "bold",
        border: "1px solid #ffe69c",
      }}
    >
      ⏱ About {waitTime} min wait
    </span>
  );
}

export default QueueEstimator;
