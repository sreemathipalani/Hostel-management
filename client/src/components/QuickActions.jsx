function QuickActions() {
  return (
    <div className="quick-actions-panel" style={{ display: "flex", gap: 12 }}>
      <button className="qa-btn">Add Student</button>
      <button className="qa-btn">Add Room</button>
      <button className="qa-btn">Complaints</button>
    </div>
  );
}

export default QuickActions;
