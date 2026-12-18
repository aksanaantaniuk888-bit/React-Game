function GameInstructions() {
    return (
        <>
            <p className="game-intro">
                Guess the 5-letter word. You have 6 attempts.
            </p>

            <div className="game-instructions">
                <p><span className="correct-letter">[a]</span> - Correct letter and correct position.</p>
                <p><span className="almost-letter">(a)</span> - Correct letter but wrong position.</p>
                <p><span className="wrong-letter">a</span> - Letter is not in the word.</p>
            </div>
        </>
    )
}

export default GameInstructions