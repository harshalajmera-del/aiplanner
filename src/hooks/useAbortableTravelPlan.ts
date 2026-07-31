import type { StreamEvent } from '../streaming/events.js';
import type { TravelRequest } from '../types/travel.js';
import { createDefaultRegistry } from '../providers/registry.js';
import { RealTimeAIOrchestrationEngine } from '../orchestrator/RealTimeAIOrchestrationEngine.js';
export function createAbortableTravelPlan() { let controller: AbortController | undefined; const engine = new RealTimeAIOrchestrationEngine(createDefaultRegistry()); return { start(request: TravelRequest, emit: (event: StreamEvent) => void): Promise<void> { controller?.abort(); controller = new AbortController(); return engine.plan(request, emit, controller.signal); }, abort(): void { controller?.abort(); } }; }
