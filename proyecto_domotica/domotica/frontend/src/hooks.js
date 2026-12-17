import { useCallback, useEffect, useRef, useState } from 'react';
import { ARDUINO_IP } from './config.js';

// Hook que mantiene el estado de los LEDs y se comunica con el Arduino.
export function useLuces() {
  const [estado, setEstado] = useState({ sala1: 0, sala2: 0, hab: 0 });
  const [conectado, setConectado] = useState(false);

  // Consulta el estado real cada 3 segundos
  useEffect(() => {
    let activo = true;
    const consultar = async () => {
      try {
        const r = await fetch(`http://${ARDUINO_IP}/status`);
        const datos = await r.json();
        if (activo) { setEstado(datos); setConectado(true); }
      } catch {
        if (activo) setConectado(false);
      }
    };
    consultar();
    const t = setInterval(consultar, 3000);
    return () => { activo = false; clearInterval(t); };
  }, []);

  // Enciende (1) o apaga (0) un LED
  const cambiar = useCallback(async (id, valor) => {
    setEstado((e) => ({ ...e, [id]: valor })); // respuesta inmediata en pantalla
    try {
      await fetch(`http://${ARDUINO_IP}/led?id=${id}&state=${valor}`);
      setConectado(true);
    } catch {
      setConectado(false);
    }
  }, []);

  return { estado, conectado, cambiar };
}

// Hook de cuenta regresiva para el apagado programado.
export function useTemporizador(alTerminar) {
  const [restante, setRestante] = useState(0);
  const callback = useRef(alTerminar);
  callback.current = alTerminar;

  useEffect(() => {
    if (restante <= 0) return;
    const t = setTimeout(() => {
      if (restante === 1) callback.current();
      setRestante(restante - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [restante]);

  return { restante, iniciar: setRestante, cancelar: () => setRestante(0) };
}
