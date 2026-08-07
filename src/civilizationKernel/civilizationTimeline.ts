/**
 * CIVILIZATION TIMELINE
 * 
 * Temporal state engine supporting historical event replay, future scenario simulations,
 * decision provenance replay, execution forks, and comparative multi-scenario analysis.
 */

import { eventBus } from '../platform/eventBus';

export interface TimelineSnapshot {
  snapshotId: string;
  timestamp: string;
  epochLabel: string;
  stateData: Record<string, any>;
  parentSnapshotId?: string;
}

export interface TimelineFork {
  forkId: string;
  baseSnapshotId: string;
  forkLabel: string;
  divergentAssumptions: Record<string, any>;
  createdAt: string;
}

export class CivilizationTimeline {
  private snapshots: TimelineSnapshot[] = [];
  private forks = new Map<string, TimelineFork>();

  public captureSnapshot(epochLabel: string, stateData: Record<string, any>, parentSnapshotId?: string): TimelineSnapshot {
    const snapshot: TimelineSnapshot = {
      snapshotId: `snap-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      epochLabel,
      stateData,
      parentSnapshotId
    };

    this.snapshots.push(snapshot);
    eventBus.publish('TIMELINE_SNAPSHOT_CAPTURED', 'Timeline', { snapshotId: snapshot.snapshotId, epochLabel });
    return snapshot;
  }

  public createTimelineFork(baseSnapshotId: string, forkLabel: string, divergentAssumptions: Record<string, any>): TimelineFork {
    const fork: TimelineFork = {
      forkId: `fork-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      baseSnapshotId,
      forkLabel,
      divergentAssumptions,
      createdAt: new Date().toISOString()
    };

    this.forks.set(fork.forkId, fork);
    eventBus.publish('TIMELINE_FORK_CREATED', 'Timeline', { forkId: fork.forkId, forkLabel });
    return fork;
  }

  public replayEventSequence(startIso: string, endIso: string): TimelineSnapshot[] {
    const startTime = new Date(startIso).getTime();
    const endTime = new Date(endIso).getTime();

    return this.snapshots.filter(s => {
      const t = new Date(s.timestamp).getTime();
      return t >= startTime && t <= endTime;
    });
  }

  public compareScenarioForks(forkIdA: string, forkIdB: string): {
    forkA?: TimelineFork;
    forkB?: TimelineFork;
    divergenceMatrix: Array<{ assumptionKey: string; valA: any; valB: any }>;
  } {
    const forkA = this.forks.get(forkIdA);
    const forkB = this.forks.get(forkIdB);

    const keys = Array.from(new Set([
      ...Object.keys(forkA?.divergentAssumptions || {}),
      ...Object.keys(forkB?.divergentAssumptions || {})
    ]));

    const divergenceMatrix = keys.map(k => ({
      assumptionKey: k,
      valA: forkA?.divergentAssumptions[k],
      valB: forkB?.divergentAssumptions[k]
    }));

    return { forkA, forkB, divergenceMatrix };
  }

  public getSnapshots(): TimelineSnapshot[] {
    return this.snapshots;
  }

  public getForks(): TimelineFork[] {
    return Array.from(this.forks.values());
  }
}

export const civilizationTimeline = new CivilizationTimeline();
