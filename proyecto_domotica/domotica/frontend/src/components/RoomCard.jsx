import LedSwitch from './LedSwitch.jsx';

// Card genérico de una habitación; "children" permite agregar controles extra.
export default function RoomCard({ habitacion, estado, cambiar, children }) {
  const algunaEncendida = habitacion.leds.some((l) => estado[l.id]);
  return (
    <article className={`card ${algunaEncendida ? 'luz' : ''}`}>
      <header>
        <span className="icono">{habitacion.icono}</span>
        <h2>{habitacion.nombre}</h2>
      </header>
      {habitacion.leds.map((l) => (
        <LedSwitch
          key={l.id}
          etiqueta={l.etiqueta}
          encendido={estado[l.id]}
          onChange={(v) => cambiar(l.id, v)}
        />
      ))}
      {children}
    </article>
  );
}
