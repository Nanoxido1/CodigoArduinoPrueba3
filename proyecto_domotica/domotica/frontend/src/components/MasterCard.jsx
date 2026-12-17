// Cuarto card: botón general de la casa (enciende / apaga todos los LEDs).
export default function MasterCard({ estado, cambiar, conectado }) {
  const ids = Object.keys(estado);
  const todasEncendidas = ids.every((id) => estado[id]);

  return (
    <article className="card master">
      <header>
        <span className="icono">🏠</span>
        <h2>Control General</h2>
      </header>
      <p className={`red ${conectado ? 'ok' : 'error'}`}>
        {conectado ? '● Arduino conectado' : '● Sin conexión con Arduino'}
      </p>
      <button
        className={`toggle grande ${todasEncendidas ? 'on' : ''}`}
        onClick={() => ids.forEach((id) => cambiar(id, todasEncendidas ? 0 : 1))}
      >
        {todasEncendidas ? 'Apagar toda la casa' : 'Encender toda la casa'}
      </button>
    </article>
  );
}
