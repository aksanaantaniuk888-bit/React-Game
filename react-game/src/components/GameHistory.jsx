import { ChartNoAxesColumnIncreasing } from 'lucide-react'
function GameHistory(props) {
    return (
        <div className="game-history">
            <h2>
                <ChartNoAxesColumnIncreasing size={22} aria-hidden="true" />
                Game History
            </h2>

            {props.gameHistory.map((game, index) => (
                <div key={index} className="game-history-row">

                    <strong>{game[0]}</strong>
                    <span>{game[1]} attempts</span>
                    <span>{game[2]} sec</span>

                    <span className={game[3]}>
                        {game[3]}
                    </span>

                </div>
            ))}
        </div>
    )
}

export default GameHistory