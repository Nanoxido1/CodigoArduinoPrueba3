# Informe Técnico: Sistema Domótico con Arduino y React

**Módulo:** Tecnologías de Conectividad y Redes, Unidad 3
**Docente:** Edgardo Cayo Miranda
**Integrantes:** ____________________ / ____________________
**Fecha:** ____________________
**IP del Frontend para revisión:** ____________________
**IP asignada al Arduino:** ____________________

## 1. Introducción y conceptos
Explica con tus palabras: automatización, domótica, cableado estructurado, control digital de salidas (HIGH/LOW) y por qué se usa una resistencia de 220 Ω con cada LED.

## 2. Materiales
Arduino (modelo con Wi-Fi), cable USB, 3 LED, 2 resistencias de 220 Ω (según pauta), protoboard, cables.

> Nota: la pauta lista 2 resistencias para 3 LED. Aclara en el informe cómo lo resolvieron (por ejemplo, una tercera resistencia o dos LED compartiendo una con el consumo analizado).

## 3. Circuito
- [ ] Captura / foto del circuito armado
- Tabla de pines (D2, D3, D4) y polaridad.
- Describe cómo trabajaron en frío (Arduino desconectado) durante el armado.

## 4. Configuración de red
- SSID usado: SinGarabatos
- Captura del Monitor Serie con la IP asignada.
- Explica cómo se conecta el Arduino al router y cómo el frontend lo encuentra.

## 5. Código Arduino (C++)
Pega fragmentos clave y explica: conexión Wi-Fi, servidor HTTP, lectura de `/led?id=..&state=..`, `digitalWrite`.

## 6. Frontend React
- [ ] Captura de los 4 cards maquetados
- Explica la estructura de componentes (`App`, `RoomCard`, `LedSwitch`, `MasterCard`, `StatusCard`, `Temporizador`), el estado (`useState`) y los hooks personalizados.
- Explica cómo funciona el apagado programado de la Habitación 1.

## 7. Pruebas de funcionamiento
| Prueba | Resultado esperado | Resultado obtenido | OK |
|---|---|---|---|
| Conexión Wi-Fi | IP en Monitor Serie | | |
| LED Sala on/off | Enciende y apaga | | |
| LED Comedor on/off | Enciende y apaga | | |
| LED Habitación on/off | Enciende y apaga | | |
| Control General | Todos on/off | | |
| Temporizador | Se apaga al llegar a 0 | | |

## 8. Autoevaluación reflexiva
- ¿Qué aprendimos?
- ¿Qué dificultades tuvimos y cómo las resolvimos?
- ¿Qué mejoraríamos (seguridad, autenticación, más habitaciones)?
