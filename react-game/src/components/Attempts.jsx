function Attempts(props) {
    return (
        <div className="stat-card">
            <p>Attempts remaining</p>
            <strong>{props.remainingAttempts}</strong>
        </div>
    )
}

export default Attempts