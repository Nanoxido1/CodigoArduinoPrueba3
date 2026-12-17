import { ARDUINO_IP } from '../config.js';

// Cuarto card: resumen del estado de la red y de los LEDs (útil para las pruebas).
export default function StatusCard({ estado, conectado }) {
  const encendidos = Object.values(estado).filter(Boolean).length;
  return (
    <article className="card">
      <header>
        <span className="icono">📡</span>
        <h2>Estado del Sistema</h2>
      </header>
      <ul className="status">
        <li><span>IP Arduino</span><strong>{ARDUINO_IP}</strong></li>
        <li><span>Wi-Fi</span><strong>{conectado ? 'Conectado' : 'Sin respuesta'}</strong></li>
        <li><span>LEDs encendidos</span><strong>{encendidos} / {Object.keys(estado).length}</strong></li>
      </ul>
    </article>
  );
}
