// IP que muestra el Monitor Serie del Arduino al conectarse al Wi-Fi.
// Cámbiala por la tuya.
export const ARDUINO_IP = '192.168.1.50';

// Habitaciones de la casa. "leds" son los ids que entiende el Arduino.
export const HABITACIONES = [
  { id: 'sala', nombre: 'Sala con Comedor', icono: '🛋️', leds: [
      { id: 'sala1', etiqueta: 'Luz Sala' },
      { id: 'sala2', etiqueta: 'Luz Comedor' },
  ]},
  { id: 'hab', nombre: 'Habitación Pequeña', icono: '🛏️', leds: [
      { id: 'hab', etiqueta: 'Luz Habitación' },
  ]},
];
