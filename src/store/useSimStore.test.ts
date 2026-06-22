import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { useSimStore } from './useSimStore';

describe('useSimStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useSimStore.getState().resetSim();
  });

  afterEach(() => {
    useSimStore.getState().resetSim();
    vi.useRealTimers();
  });

  it('starts in IDLE state', () => {
    const state = useSimStore.getState();
    expect(state.currentScenario).toBe('IDLE');
    expect(state.baggageStatus).toBe('IDLE');
    expect(state.blockchainLedger).toHaveLength(1);
    expect(state.blockchainLedger[0].action).toBe('Sistem Başlatma');
  });

  it('resets to initial state', () => {
    const store = useSimStore.getState();
    store.triggerScenario('NORMAL');
    store.resetSim();
    const state = useSimStore.getState();
    expect(state.currentScenario).toBe('IDLE');
    expect(state.baggageStatus).toBe('IDLE');
    expect(state.timelineStep).toBe(0);
  });

  it('adds blocks to blockchain ledger', () => {
    const store = useSimStore.getState();
    store.addBlock('Test Action', 'Test data');
    const state = useSimStore.getState();
    expect(state.blockchainLedger).toHaveLength(2);
    expect(state.blockchainLedger[1].action).toBe('Test Action');
    expect(state.blockchainLedger[1].data).toBe('Test data');
    expect(state.blockchainLedger[1].previousHash).toBe(state.blockchainLedger[0].hash);
  });

  it('maintains blockchain hash chain integrity', () => {
    const store = useSimStore.getState();
    store.addBlock('Block 1', 'Data 1');
    store.addBlock('Block 2', 'Data 2');
    store.addBlock('Block 3', 'Data 3');
    const ledger = useSimStore.getState().blockchainLedger;
    for (let i = 1; i < ledger.length; i++) {
      expect(ledger[i].previousHash).toBe(ledger[i - 1].hash);
      expect(ledger[i].index).toBe(i);
    }
  });

  it('adds PLC logs with max 50 entries', () => {
    const store = useSimStore.getState();
    for (let i = 0; i < 55; i++) {
      store.addPlcLog('TEST', `Log ${i}`);
    }
    const state = useSimStore.getState();
    expect(state.plcLogs.length).toBeLessThanOrEqual(50);
  });

  it('sets notification and clears it', () => {
    const store = useSimStore.getState();
    store.setNotification('Test', 'Message', 'success');
    expect(useSimStore.getState().activeNotification).toEqual({ title: 'Test', message: 'Message', type: 'success' });
    store.clearNotification();
    expect(useSimStore.getState().activeNotification).toBeNull();
  });

  it('validates Miles&Smiles number correctly', () => {
    const store = useSimStore.getState();
    store.validateMilesSmiles('TK123456789');
    expect(useSimStore.getState().milesSmilesStatus).toBe('VALIDATING');
    vi.advanceTimersByTime(2000);
    expect(useSimStore.getState().milesSmilesStatus).toBe('VALID');
    expect(useSimStore.getState().claimStatus).toBe('ACCEPTED');
  });

  it('rejects invalid Miles&Smiles number', () => {
    const store = useSimStore.getState();
    store.validateMilesSmiles('INVALID');
    vi.advanceTimersByTime(2000);
    expect(useSimStore.getState().milesSmilesStatus).toBe('INVALID');
  });

  describe('NORMAL scenario', () => {
    it('progresses through all baggage states', () => {
      useSimStore.getState().triggerScenario('NORMAL');
      expect(useSimStore.getState().baggageStatus).toBe('CHECKIN');
      expect(useSimStore.getState().currentScenario).toBe('NORMAL');

      vi.advanceTimersByTime(3000);
      expect(useSimStore.getState().baggageStatus).toBe('XRAY_SCAN');

      vi.advanceTimersByTime(1500);
      vi.advanceTimersByTime(3000);
      expect(useSimStore.getState().baggageStatus).toBe('LOADING');

      vi.advanceTimersByTime(3000);
      expect(useSimStore.getState().baggageStatus).toBe('IN_TRANSIT');

      vi.advanceTimersByTime(3000);
      expect(useSimStore.getState().baggageStatus).toBe('ARRIVED');

      vi.advanceTimersByTime(3000);
      expect(useSimStore.getState().baggageStatus).toBe('DELIVERED');
    });
  });

  describe('FRAUD scenario', () => {
    it('detects pre-existing damage and rejects claim', () => {
      useSimStore.getState().triggerScenario('FRAUD');
      expect(useSimStore.getState().baggageDetails.hasPreflightDamage).toBe(true);

      vi.advanceTimersByTime(30000);
      const state = useSimStore.getState();
      expect(state.claimStatus).toBe('REJECTED');
      expect(state.showCompareModel).toBe(true);
    });
  });

  describe('DAMAGE scenario', () => {
    it('detects new damage and offers compensation', () => {
      useSimStore.getState().triggerScenario('DAMAGE');

      vi.advanceTimersByTime(10000);
      const state = useSimStore.getState();
      expect(state.baggageDetails.hasPostflightDamage).toBe(true);
      expect(state.claimStatus).toBe('PENDING');
    });
  });

  describe('STUCK scenario', () => {
    it('triggers and resolves conveyor jam', () => {
      useSimStore.getState().triggerScenario('STUCK');
      vi.advanceTimersByTime(3000);
      expect(useSimStore.getState().isBaggageStuck).toBe(true);
      expect(useSimStore.getState().stuckConveyorSector).toBe('Sektör 4B');

      vi.advanceTimersByTime(5000);
      expect(useSimStore.getState().isBaggageStuck).toBe(false);
    });
  });
});
