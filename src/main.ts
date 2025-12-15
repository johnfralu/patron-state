// Importamos el contexto
import { TrafficLight } from './TrafficLight';

// Creamos una instancia del semáforo
const trafficLight = new TrafficLight();

// Simulamos varios cambios de estado
for (let i = 0; i < 6; i++) {

  // Muestra el comportamiento del estado actual
  trafficLight.showSignal();

  // Cambia al siguiente estado
  trafficLight.next();
}

// Ejecutamos el código con 
// npx ts-node src/main.ts