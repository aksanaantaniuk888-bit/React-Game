import { Clock } from 'lucide-react'
function GameDuration(props) {
    return (
        <>
            {props.gameOver && (
                <div className="stat-card">
                    <Clock size={24} color="var(--purple)" aria-hidden="true" />
                    <p>Game duration</p>
                    <strong>{props.gameDuration} sec</strong>
                </div>
            )}
        </>
    )
}

export default GameDuration