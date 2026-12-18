function GameDuration(props) {
    return (
        <>
            {props.gameOver && (
                <div className="stat-card">
                    <p>Game duration</p>
                    <strong>{props.gameDuration} sec</strong>
                </div>
            )}
        </>
    )
}

export default GameDuration