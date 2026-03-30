// Centralized Event Bus using Node.js EventEmitter

import { EventEmitter } from 'events';
import { EventMap, EventName } from './event-types';
import { logger } from '../logger';

type EventListener<T> = (payload: T) => void | Promise<void>;

class EventBus extends EventEmitter {
  private static instance: EventBus;

  private constructor() {
    super();
    this.setMaxListeners(50); // Allow more listeners for scalability
  }

  static getInstance(): EventBus {
    if (!EventBus.instance) {
      EventBus.instance = new EventBus();
    }
    return EventBus.instance;
  }

  // Type-safe emit
  emit<K extends EventName>(event: K, payload: EventMap[K]): boolean {
    logger.debug(`Event emitted: ${event}`);
    return super.emit(event, payload);
  }

  // Type-safe on
  on<K extends EventName>(
    event: K,
    listener: EventListener<EventMap[K]>
  ): this {
    return super.on(event, listener);
  }

  // Type-safe once
  once<K extends EventName>(
    event: K,
    listener: EventListener<EventMap[K]>
  ): this {
    return super.once(event, listener);
  }

  // Type-safe off
  off<K extends EventName>(
    event: K,
    listener: EventListener<EventMap[K]>
  ): this {
    return super.off(event, listener);
  }

  // Remove all listeners for an event
  clear(event?: EventName): void {
    if (event) {
      this.removeAllListeners(event);
    } else {
      this.removeAllListeners();
    }
  }

  // Get listener count for monitoring
  getListenerCount(event: EventName): number {
    return this.listenerCount(event);
  }
}

// Singleton export
export const eventBus = EventBus.getInstance();
