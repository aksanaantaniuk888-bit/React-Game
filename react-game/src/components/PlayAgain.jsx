import { RefreshCw } from 'lucide-react'
function PlayAgain(props) {
    return (
        <>
            {props.gameOver && (
                <button className="game-button play-again-button" onClick={props.onPlayAgain}> <RefreshCw size={20} aria-hidden="true" /> Play Again</button>
            )}
        </>
    )
}

export default PlayAgain