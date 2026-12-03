import { describe, it, expect } from 'vitest';
import type { GoalNode, GoalStatus } from './types.js';

describe('GoalNode type contract', () => {
  it('accepts a minimal goal node', () => {
    const node: GoalNode = { id: 'g1', label: 'Install DB', status: 'pending' };
    expect(node.id).toBe('g1');
    expect(node.label).toBe('Install DB');
    expect(node.status).toBe('pending');
    expect(node.description).toBeUndefined();
  });

  it('accepts a goal node with description', () => {
    const node: GoalNode = {
      id: 'g2',
      label: 'Configure connection',
      status: 'active',
      description: 'Set up the database connection string',
    };
    expect(node.description).toBe('Set up the database connection string');
  });

  it('accepts all four status values', () => {
    const statuses: GoalStatus[] = ['satisfied', 'active', 'pending', 'blocked'];
    expect(statuses).toHaveLength(4);
  });
});
