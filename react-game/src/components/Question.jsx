// child component Question just recieve info from Parents (App.jsx) and display 
function Question(props) {
    return (
        <p className="game-question">{props.question}</p>
    )
}

export default Question