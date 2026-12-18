function LatestGuess(props) {
    return (
        <>
            {props.guessHistory.length > 0 && (<div className="latest-guess">
                <h3>Latest Guess</h3>

                {props.guessHistory[0].split(" ").map((letter, index) => {

                    // Set default letter color - black 
                    let color = "N";

                    // Check brackets and assign a color class
                    if (letter.includes("[")) {
                        color = "R"; // - purple
                    } else if (letter.includes("(")) {
                        color = "A"; // - orange
                    }

                    // Display the letter with its color
                    return (
                        <span key={index} className={color}>
                            {letter}
                        </span>
                    );
                })}
            </div>
            )}
        </>
    )
}

export default LatestGuess