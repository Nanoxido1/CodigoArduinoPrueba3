/*
  Proyecto Domótica - Unidad 3
  CFT Estatal Arica y Parinacota - Tecnologías de Conectividad y Redes

  Control de 3 LEDs por Wi-Fi mediante un servidor HTTP simple.
  Compatible con Arduino UNO WiFi Rev2 (librería WiFiNINA).
  Si usas ESP8266/ESP32 mira las notas en el README.

  Endpoints (HTTP GET):
    /status        -> {"sala1":0,"sala2":0,"hab":0}
    /led?id=sala1&state=1
    /led?id=sala2&state=0
    /led?id=hab&state=1

  Circuito (¡armar siempre con el Arduino DESCONECTADO!):
    Pin 2 -> resistencia 220 ohm -> LED Sala (ánodo, pata larga) -> GND
    Pin 3 -> resistencia 220 ohm -> LED Comedor (ánodo) -> GND
    Pin 4 -> resistencia 220 ohm -> LED Habitación (ánodo) -> GND
*/

#include <SPI.h>
#include <WiFiNINA.h>   // Para UNO WiFi Rev2 / Nano 33 IoT

// ---------- Configuración Wi-Fi ----------
const char ssid[] = "SinGarabatos";
const char pass[] = "PrometoNoDecirGarabatos";

// ---------- Pines de los LEDs ----------
const int PIN_SALA   = 2;  // Sala con comedor, LED 1
const int PIN_COMEDOR = 3; // Sala con comedor, LED 2
const int PIN_HAB    = 4;  // Habitación pequeña

int estadoSala = 0, estadoComedor = 0, estadoHab = 0;

WiFiServer server(80);

// Devuelve el pin según el id recibido (-1 si no existe)
int pinPorId(const String &id) {
  if (id == "sala1") return PIN_SALA;
  if (id == "sala2") return PIN_COMEDOR;
  if (id == "hab")   return PIN_HAB;
  return -1;
}

// Actualiza la variable de estado de un LED
void guardarEstado(const String &id, int s) {
  if (id == "sala1") estadoSala = s;
  else if (id == "sala2") estadoComedor = s;
  else if (id == "hab") estadoHab = s;
}

// Envía cabeceras HTTP con CORS para que React pueda consultar
void enviarCabeceras(WiFiClient &client, int codigo) {
  client.print("HTTP/1.1 ");
  client.println(codigo == 200 ? "200 OK" : "400 Bad Request");
  client.println("Content-Type: application/json");
  client.println("Access-Control-Allow-Origin: *");
  client.println("Connection: close");
  client.println();
}

void enviarEstado(WiFiClient &client) {
  client.print("{\"sala1\":");  client.print(estadoSala);
  client.print(",\"sala2\":");  client.print(estadoComedor);
  client.print(",\"hab\":");    client.print(estadoHab);
  client.println("}");
}

void setup() {
  Serial.begin(9600);
  pinMode(PIN_SALA, OUTPUT);
  pinMode(PIN_COMEDOR, OUTPUT);
  pinMode(PIN_HAB, OUTPUT);

  // Conexión al router principal
  Serial.print("Conectando a ");
  Serial.println(ssid);
  while (WiFi.begin(ssid, pass) != WL_CONNECTED) {
    Serial.println("Reintentando...");
    delay(3000);
  }
  server.begin();
  Serial.print("Conectado. IP del Arduino: ");
  Serial.println(WiFi.localIP());   // <- anota esta IP
}

void loop() {
  WiFiClient client = server.available();
  if (!client) return;

  // Leemos la primera línea de la petición: "GET /led?id=hab&state=1 HTTP/1.1"
  String linea = client.readStringUntil('\r');
  while (client.available()) client.read(); // descartamos el resto

  if (linea.indexOf("/led?") >= 0) {
    int i = linea.indexOf("id=");
    int j = linea.indexOf("&state=");
    if (i > 0 && j > i) {
      String id = linea.substring(i + 3, j);
      int estado = linea.substring(j + 7, j + 8).toInt();
      int pin = pinPorId(id);
      if (pin >= 0) {
        digitalWrite(pin, estado ? HIGH : LOW);
        guardarEstado(id, estado ? 1 : 0);
        enviarCabeceras(client, 200);
        enviarEstado(client);
      } else {
        enviarCabeceras(client, 400);
        client.println("{\"error\":\"id invalido\"}");
      }
    } else {
      enviarCabeceras(client, 400);
      client.println("{\"error\":\"parametros\"}");
    }
  } else {
    // /status o cualquier otra ruta devuelve el estado actual
    enviarCabeceras(client, 200);
    enviarEstado(client);
  }
  client.stop();
}
