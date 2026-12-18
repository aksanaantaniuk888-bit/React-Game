function PlayAgain(props) {
    return (
        <>
            {props.gameOver && (
                <button className="game-button play-again-button" onClick={props.onPlayAgain}>Play Again</button>
            )}
        </>
    )
}

export default PlayAgain