// Importamos la interfaz State
import { TrafficLightState } from './TrafficLightState';

// Importamos el contexto
import { TrafficLight } from './TrafficLight';

// Importamos el siguiente estado
import { GreenState } from './GreenState';

// Estado concreto que representa la luz roja
export class RedState implements TrafficLightState {

  // Comportamiento específico del estado rojo
  showSignal(): void {
    console.log('🔴 Luz Roja: Detenerse');
  }

  // Cambia el estado del semáforo a verde
  next(light: TrafficLight): void {
    light.setState(new GreenState());
  }
}
