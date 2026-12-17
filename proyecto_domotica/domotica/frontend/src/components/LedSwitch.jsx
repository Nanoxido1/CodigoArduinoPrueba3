// Interruptor con indicador de estado para un LED.
export default function LedSwitch({ etiqueta, encendido, onChange }) {
  return (
    <div className="led-row">
      <span className={`indicador ${encendido ? 'on' : ''}`} aria-hidden="true" />
      <span className="led-etiqueta">{etiqueta}</span>
      <button
        className={`toggle ${encendido ? 'on' : ''}`}
        onClick={() => onChange(encendido ? 0 : 1)}
        aria-pressed={!!encendido}
      >
        {encendido ? 'Apagar' : 'Encender'}
      </button>
    </div>
  );
}
