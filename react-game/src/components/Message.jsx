function Message(props) {
    return (
        <>
            {props.message && (<p className="game-message">{props.message}</p>)}
        </>
    )
}
export default Message