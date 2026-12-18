import { List } from 'lucide-react'
function GuessHistory(props) {
    return (
        <div className="guess-history">
            <h2>
                <List size={22} aria-hidden="true" />
                Guess History
            </h2>

            {props.guessHistory.map((guess, index) => (
                <p key={index} className="guess-row">

                    {guess.split(" ").map((letter, letterIndex) => {

                        // Set default letter status-black
                        let color = "N";

                        // Check brackets and assign a color class
                        if (letter.includes("[")) {
                            color = "R"; // purple
                        } else if (letter.includes("(")) {
                            color = "A"; // orange
                        }

                        return (
                            <span key={letterIndex} className={color}>
                                {letter}
                            </span>
                        );
                    })}

                </p>
            ))}
        </div>
    )
}

export default GuessHistory