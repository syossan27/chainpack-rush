// 状態コンボ（仕様書 第5章）
import { COMBOS, type ComboRule } from '../config/balance';
import type { Element, Status } from './types';

/** その属性が消費する状態があればコンボを返す */
export function findCombo(
  element: Element | undefined,
  statuses: { has(s: Status): boolean },
): ComboRule | null {
  if (!element) return null;
  for (const rule of COMBOS) {
    if (rule.element === element && statuses.has(rule.status)) return rule;
  }
  return null;
}
