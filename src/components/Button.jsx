import "../styles/Button.css";
function Button({ children, className, onClick, disabled = false }) {
    return (
        <button
            disabled={disabled}
            className={`Button ${className}`}
            onClick={onClick ? () => onClick() : null}
        >
            {children}
        </button>
    );
}

export default Button;
