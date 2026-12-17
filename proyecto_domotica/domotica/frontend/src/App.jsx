import { HABITACIONES } from './config.js';
import { useLuces, useTemporizador } from './hooks.js';
import RoomCard from './components/RoomCard.jsx';
import MasterCard from './components/MasterCard.jsx';
import Temporizador from './components/Temporizador.jsx';
import StatusCard from './components/StatusCard.jsx';

export default function App() {
  const { estado, conectado, cambiar } = useLuces();
  // Al terminar la cuenta regresiva se apaga la luz de la Habitación 1
  const timer = useTemporizador(() => cambiar('hab', 0));

  return (
    <main>
      <h1>Casa Domótica</h1>
      <section className="grid">
        <MasterCard estado={estado} cambiar={cambiar} conectado={conectado} />
        {HABITACIONES.map((h) => (
          <RoomCard key={h.id} habitacion={h} estado={estado} cambiar={cambiar}>
            {h.id === 'hab' && (
              <Temporizador {...timer} />
            )}
          </RoomCard>
        ))}
        <StatusCard estado={estado} conectado={conectado} />
      </section>
    </main>
  );
}
