import { useState } from 'react';

// Permite programar el apagado automático de la luz de la Habitación 1.
export default function Temporizador({ restante, iniciar, cancelar }) {
  const [minutos, setMinutos] = useState(1);
  const mm = String(Math.floor(restante / 60)).padStart(2, '0');
  const ss = String(restante % 60).padStart(2, '0');

  return (
    <div className="temporizador">
      <h3>⏱ Apagado programado</h3>
      {restante > 0 ? (
        <>
          <p className="cuenta">Se apagará en {mm}:{ss}</p>
          <button className="secundario" onClick={cancelar}>Cancelar</button>
        </>
      ) : (
        <div className="fila">
          <input
            type="number" min="1" max="120" value={minutos}
            onChange={(e) => setMinutos(Math.max(1, Number(e.target.value)))}
          />
          <span>min</span>
          <button className="secundario" onClick={() => iniciar(minutos * 60)}>Programar</button>
        </div>
      )}
    </div>
  );
}
