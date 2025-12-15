import { TrafficLightState } from './TrafficLightState';
import { TrafficLight } from './TrafficLight';
import { YellowState } from './YellowState';

// Estado concreto que representa la luz verde
export class GreenState implements TrafficLightState {

  // Acción del estado verde
  showSignal(): void {
    console.log('🟢 Luz Verde: Avanzar');
  }

  // Transición al estado amarillo
  next(light: TrafficLight): void {
    light.setState(new YellowState());
  }
}
