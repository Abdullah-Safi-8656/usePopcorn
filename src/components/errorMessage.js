function ErrorMessage({ message }) {
  return (
    <p className="error">
      <span>{message === "You are offline" ? "💥" : "⛔"}</span> {message}
    </p>
  );
}

export default ErrorMessage