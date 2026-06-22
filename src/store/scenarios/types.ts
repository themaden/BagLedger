import type { BaggageDetails, BaggageStatusType } from '../useSimStore';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SetFn = (partial: any) => void;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GetFn = () => any;

export interface ScenarioContext {
  bag: BaggageDetails;
  set: SetFn;
  get: GetFn;
  addBlock: (action: string, data: string) => void;
  addPlcLog: (source: string, message: string) => void;
  setNotification: (title: string, message: string, type: 'info' | 'success' | 'warning' | 'danger') => void;
  setBaggageStatus: (status: BaggageStatusType) => void;
  schedule: (fn: () => void, ms: number) => void;
}
