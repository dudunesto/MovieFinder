import './ErrorMessage.css';

export default function ErrorMessage({ error, onRetry }) {
  const message =
    typeof error === 'string'
      ? error
      : error?.message || 'Ha ocurrido un error inesperado.';

  return (
    <div className="error-message" role="alert">
      <h3 className="error-message__title">Algo salió mal</h3>
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="error-message__retry"
          onClick={onRetry}
        >
          Reintentar
        </button>
      )}
    </div>
  );
}
