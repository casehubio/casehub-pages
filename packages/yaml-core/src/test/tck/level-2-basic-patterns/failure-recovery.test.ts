import { describe, it, expect } from 'vitest';
import { RecoveryState } from '../../../step/recovery.js';
import type {
  FailureRecoveryHandler,
  RecoveryContext,
  RecoveryAction,
  UserInputProvider,
  WaitProvider,
  WaitRequest,
  WaitResult,
} from '../../../step/recovery.js';

describe('Failure recovery integration', () => {
  describe('RecoveryState depth and cycle tracking', () => {
    it('tracks chain across nested descents', () => {
      const s0 = RecoveryState.initial(5);
      const s1 = s0.descend('a.yaml');
      const s2 = s1.descend('b.yaml');

      expect(s2.depth).toBe(2);
      expect(s2.chain.size).toBe(2);
      expect(s2.wouldCycle('a.yaml')).toBe(true);
      expect(s2.wouldCycle('b.yaml')).toBe(true);
      expect(s2.wouldCycle('c.yaml')).toBe(false);

      expect(s0.depth).toBe(0);
      expect(s0.chain.size).toBe(0);
    });

    it('depth limit prevents further recovery', () => {
      let state = RecoveryState.initial(2);
      state = state.descend('a.yaml');
      state = state.descend('b.yaml');
      expect(state.isAtLimit()).toBe(true);
      expect(state.wouldCycle('a.yaml')).toBe(true);
    });

    it('cycle detection with same path', () => {
      const state = RecoveryState.initial(10).descend('loop.yaml');
      expect(state.wouldCycle('loop.yaml')).toBe(true);
    });
  });

  describe('PromptUser fallback', () => {
    it('prompt-user action is a valid RecoveryAction kind', () => {
      const handler: FailureRecoveryHandler = {
        canRecover: () => true,
        diagnose: (): RecoveryAction => ({
          kind: 'prompt-user',
          promptText: 'Enter API key',
          variableName: 'apiKey',
          capability: 'sms',
          metadata: {},
        }),
      };

      const failure = { message: 'sms not ready', failureCategory: 'unmet-requirement' };
      expect(handler.canRecover(failure)).toBe(true);
      const action = handler.diagnose(failure, {
        stepIndex: 0,
        stepName: 'require-capability',
        currentDepth: 0,
        maxDepth: 3,
        recoveryChain: new Set(),
      });
      expect(action.kind).toBe('prompt-user');
      if (action.kind === 'prompt-user') {
        expect(action.promptText).toBe('Enter API key');
        expect(action.variableName).toBe('apiKey');
        expect(action.capability).toBe('sms');
      }
    });
  });

  describe('Handler selection', () => {
    it('skips handlers that cannot recover the failure', () => {
      const wrongHandler: FailureRecoveryHandler = {
        canRecover: (f) => f.failureCategory === 'timeout',
        diagnose: (): RecoveryAction => ({ kind: 'resolved', explanation: 'wrong' }),
      };
      const rightHandler: FailureRecoveryHandler = {
        canRecover: (f) => f.failureCategory === 'unmet-requirement',
        diagnose: (): RecoveryAction => ({ kind: 'resolved', explanation: 'correct' }),
      };

      const failure = { message: 'not ready', failureCategory: 'unmet-requirement' };

      expect(wrongHandler.canRecover(failure)).toBe(false);
      expect(rightHandler.canRecover(failure)).toBe(true);

      const action = rightHandler.diagnose(failure, {
        stepIndex: 0,
        stepName: 'test',
        currentDepth: 0,
        maxDepth: 3,
        recoveryChain: new Set(),
      });
      expect(action.kind).toBe('resolved');
      if (action.kind === 'resolved') {
        expect(action.explanation).toBe('correct');
      }
    });

    it('first matching handler wins', () => {
      const handler1: FailureRecoveryHandler = {
        canRecover: () => true,
        diagnose: (): RecoveryAction => ({ kind: 'resolved', explanation: 'first' }),
      };
      const handler2: FailureRecoveryHandler = {
        canRecover: () => true,
        diagnose: (): RecoveryAction => ({ kind: 'resolved', explanation: 'second' }),
      };

      const failure = { message: 'error' };
      expect(handler1.canRecover(failure)).toBe(true);
      const action = handler1.diagnose(failure, {
        stepIndex: 0,
        stepName: 'test',
        currentDepth: 0,
        maxDepth: 3,
        recoveryChain: new Set(),
      });
      if (action.kind === 'resolved') {
        expect(action.explanation).toBe('first');
      }

      expect(handler2.canRecover(failure)).toBe(true);
      const action2 = handler2.diagnose(failure, {
        stepIndex: 0,
        stepName: 'test',
        currentDepth: 0,
        maxDepth: 3,
        recoveryChain: new Set(),
      });
      if (action2.kind === 'resolved') {
        expect(action2.explanation).toBe('second');
      }
    });
  });

  describe('UserInputProvider / PromptUser', () => {
    it('UserInputProvider accepts prompt and context, returns input', () => {
      const provider: UserInputProvider = (prompt, context) => {
        expect(prompt).toBe('Enter value');
        expect(context['capability']).toBe('sms');
        return 'user-input';
      };
      const result = provider('Enter value', { capability: 'sms' });
      expect(result).toBe('user-input');
    });

    it('provider returning null signals cancellation', () => {
      const provider: UserInputProvider = () => null;
      expect(provider('Enter value', {})).toBeNull();
    });

    it('multiple prompt outputs accumulate independently', () => {
      const accumulator: Record<string, unknown> = {};
      accumulator['phone'] = '+1234567890';
      accumulator['email'] = 'user@example.com';
      expect(accumulator['phone']).toBe('+1234567890');
      expect(accumulator['email']).toBe('user@example.com');
      expect(Object.keys(accumulator)).toHaveLength(2);
    });
  });

  describe('WaitProvider / AwaitStep', () => {
    it('WaitProvider accepts WaitRequest and returns WaitResult', () => {
      const provider: WaitProvider = (request: WaitRequest): WaitResult => {
        expect(request.name).toBe('approval');
        expect(request.description).toBe('Needs approval');
        expect(request.context['requestId']).toBe('123');
        return { kind: 'completed', payload: { approved: true } };
      };
      const result = provider({
        name: 'approval',
        description: 'Needs approval',
        context: { requestId: '123' },
      });
      expect(result.kind).toBe('completed');
      if (result.kind === 'completed') {
        expect(result.payload['approved']).toBe(true);
      }
    });

    it('WaitResult timed-out variant', () => {
      const result: WaitResult = { kind: 'timed-out', name: 'approval' };
      expect(result.kind).toBe('timed-out');
      if (result.kind === 'timed-out') {
        expect(result.name).toBe('approval');
      }
    });

    it('WaitResult cancelled variant', () => {
      const result: WaitResult = { kind: 'cancelled', name: 'approval', reason: 'user declined' };
      expect(result.kind).toBe('cancelled');
      if (result.kind === 'cancelled') {
        expect(result.reason).toBe('user declined');
      }
    });

    it('WaitRequest timeout is optional', () => {
      const request: WaitRequest = {
        name: 'approval',
        description: null,
        context: {},
      };
      expect(request.timeout).toBeUndefined();
    });

    it('WaitRequest timeout in milliseconds', () => {
      const request: WaitRequest = {
        name: 'approval',
        description: null,
        context: {},
        timeout: 30000,
      };
      expect(request.timeout).toBe(30000);
    });
  });
});
