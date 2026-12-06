import { parse } from 'yaml';
import type { ResolvedStep } from '@casehubio/yaml-core/step';
import { Walker } from '@casehubio/yaml-core/step';
import { StepPositionScanner, type StepLineInfo } from '@casehubio/yaml-core';
import { demoCatalog } from './demo-catalog.js';
import './pages-step-viewer.js';
import type { PagesStepViewer } from './pages-step-viewer.js';

let cachedInfos: StepLineInfo[] = [];

function getViewer(): PagesStepViewer {
  return document.querySelector('pages-step-viewer') as PagesStepViewer;
}

(window as any).updateYaml = (yaml: string): void => {
  const viewer = getViewer();
  if (!viewer) return;

  if (!yaml.trim()) {
    viewer.steps = [];
    viewer.positionInfos = [];
    viewer.error = null;
    cachedInfos = [];
    return;
  }

  try {
    const doc = parse(yaml) as unknown;
    if (!doc || !Array.isArray(doc)) {
      viewer.steps = [];
      viewer.positionInfos = [];
      viewer.error = doc ? 'YAML must be a list of steps' : null;
      cachedInfos = [];
      return;
    }
    const steps: ResolvedStep[] = Walker.resolve(
      doc as Record<string, unknown>[],
      demoCatalog,
    );
    const infos = StepPositionScanner.scan(yaml);
    viewer.steps = steps;
    viewer.positionInfos = infos;
    viewer.error = null;
    cachedInfos = infos;
  } catch (e) {
    viewer.steps = [];
    viewer.positionInfos = [];
    viewer.error = e instanceof Error ? e.message : String(e);
    cachedInfos = [];
  }
};

(window as any).syncCursorLine = (line: number): void => {
  const viewer = getViewer();
  if (viewer) viewer.syncLine(line);
};

(window as any).registerClickCallback = (fn: (line: string) => void): void => {
  const viewer = getViewer();
  if (!viewer) return;

  viewer.addEventListener('viewer-select', ((e: CustomEvent<{ line: number; endLine: number }>) => {
    fn(String(e.detail.line));
  }) as EventListener);
};
