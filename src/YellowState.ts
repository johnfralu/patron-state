import { TrafficLightState } from './TrafficLightState';
import { TrafficLight } from './TrafficLight';
import { RedState } from './RedState';

// Estado concreto que representa la luz amarilla
export class YellowState implements TrafficLightState {

  // Acción del estado amarillo
  showSignal(): void {
    console.log('🟡 Luz Amarilla: Precaución');
  }

  // Transición de regreso al estado rojo
  next(light: TrafficLight): void {
    light.setState(new RedState());
  }
}
