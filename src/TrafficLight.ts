// Importa la interfaz State
import { TrafficLightState } from './TrafficLightState';

// Importa el estado inicial del semáforo
import { RedState } from './RedState';

// Clase Contexto que cambia su comportamiento según el estado
export class TrafficLight {

  // Referencia al estado actual
  private state: TrafficLightState;

  // Constructor: el semáforo inicia en rojo
  constructor() {
    this.state = new RedState();
  }

  // Permite cambiar el estado actual
  setState(state: TrafficLightState): void {
    this.state = state;
  }

  // Delegamos el comportamiento al estado actual
  showSignal(): void {
    this.state.showSignal();
  }

  // Delegamos la transición al estado actual
  next(): void {
    this.state.next(this);
  }
}
