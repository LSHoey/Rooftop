import { EventEmitter } from 'events';

class EventBus extends EventEmitter {
  // You can add custom methods for your event bus here
}

const eventBus = new EventBus();

export { eventBus };