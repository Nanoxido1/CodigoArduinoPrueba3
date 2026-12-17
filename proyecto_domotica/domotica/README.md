# Proyecto Domótica: Arduino + React

Control de 3 LEDs (2 en Sala/Comedor, 1 en Habitación Pequeña) desde una interfaz web en React, con el Arduino conectado por Wi-Fi.

## Estructura

```
domotica/
├── arduino/domotica/domotica.ino   # Código C++ (servidor HTTP + Wi-Fi)
└── frontend/                       # Proyecto React (Vite)
    └── src/
        ├── config.js               # IP del Arduino y definición de habitaciones
        ├── hooks.js                # Comunicación con Arduino y temporizador
        └── components/             # RoomCard, LedSwitch, MasterCard, StatusCard, Temporizador
```

## 1. Circuito (trabajar siempre EN FRÍO: Arduino desconectado)

| Pin Arduino | Componente |
|---|---|
| D2 | Resistencia 220 Ω → LED Sala (ánodo) |
| D3 | Resistencia 220 Ω → LED Comedor (ánodo) |
| D4 | Resistencia 220 Ω → LED Habitación (ánodo) |
| GND | Cátodo (pata corta) de los 3 LEDs, por la línea de tierra del protoboard |

Polaridad: pata larga = ánodo (+), pata corta = cátodo (−). Conecta el cable USB solo cuando el circuito esté revisado.

## 2. Arduino

1. Abre `arduino/domotica/domotica.ino` en el Arduino IDE.
2. Instala la librería **WiFiNINA** (Administrador de librerías).
3. Selecciona la placa y sube el sketch.
4. Abre el Monitor Serie (9600): aparecerá `IP del Arduino: 192.168.x.x`. Anótala.

SSID y contraseña ya están configurados (`SinGarabatos`).

**Importante:** un Arduino UNO clásico no tiene Wi-Fi. Necesitas UNO WiFi Rev2 (este sketch) o un módulo ESP8266/ESP32. Con ESP8266 cambia `#include <WiFiNINA.h>` por `#include <ESP8266WiFi.h>` y usa los pines GPIO que correspondan. Si tu laboratorio usa otra placa, consúltalo con el docente.

Prueba rápida desde el navegador: `http://IP_ARDUINO/led?id=sala1&state=1`

## 3. React

```bash
cd frontend
# edita src/config.js y pon la IP de tu Arduino
npm install
npm run dev
```

La IP de tu **Frontend** para la revisión es la de tu PC en la red + puerto 5173, por ejemplo `http://192.168.1.20:5173` (ejecuta `ipconfig` en Windows o `ip a` en Linux/Mac).

## 4. Qué hace cada card

1. **Control General**: enciende/apaga toda la casa e indica si hay conexión.
2. **Sala con Comedor**: 2 LEDs con interruptor independiente.
3. **Habitación Pequeña**: 1 LED + apagado programado (minutos) con cuenta regresiva.
4. **Estado del Sistema**: IP, estado Wi-Fi y LEDs encendidos.

## 5. Pruebas para el informe

- Wi-Fi: el Monitor Serie muestra IP y la card muestra "Conectado".
- Conmutación: cada LED se enciende y apaga de forma independiente.
- Temporizador: programa 1 minuto y verifica que el LED se apague solo.
- Cortar el Wi-Fi: la card pasa a "Sin conexión".
