/**
 * @jest-environment node
 */
import { trimTrailingSlashes } from './url';

test('I125: teste falhado para demonstrar o bloqueio (não integrar)', () => {
  expect(trimTrailingSlashes('http://exemplo.pt/')).toBe('http://exemplo.pt/');
});
