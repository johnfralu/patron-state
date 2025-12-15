// Importamos SOLO el tipo TrafficLight para evitar dependencias circulares
import type { TrafficLight } from './TrafficLight';

// Interfaz que define el comportamiento común de todos los estados
export interface TrafficLightState {

  // Muestra la acción asociada al estado actual
  showSignal(): void;

  // Cambia al siguiente estado
  // Recibe el contexto (TrafficLight) para poder modificar su estado
  next(light: TrafficLight): void;
}
