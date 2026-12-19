import { useState } from 'react'
function GuessForm(props) {

    const [guessWord, setGuessWord] = useState("");


    const handleSubmit = (event) => {
        event.preventDefault();
        props.onGuess(guessWord);
        //clear the input
        setGuessWord("");
    }

    return ( // for -> htmlFor, 
        <form className="guess-form" onSubmit={handleSubmit}>
            <label htmlFor="guess">Enter your guess:</label>
            <input className="guess-input" placeholder="Enter a 5-letter word" type="text" id="guess" required autoComplete="off" value={guessWord} onChange={(event) => setGuessWord(event.target.value)} disabled={props.gameOver} />

            <button className="game-button submit-button" id="submit" type="submit" disabled={props.gameOver}>Submit</button>
        </form>
    )

}
export default GuessForm