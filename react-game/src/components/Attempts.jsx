import { Target } from 'lucide-react'
function Attempts(props) {
    return (
        <div className="stat-card">
            <Target size={24} color="var(--purple)" aria-hidden="true" />
            <p>Attempts remaining</p>
            <strong>{props.remainingAttempts}</strong>
        </div>
    )
}

export default Attempts