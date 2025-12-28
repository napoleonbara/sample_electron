import { Coucourde } from '../src/coucourde';

test('adds setting to argument', () => {
  const c = new Coucourde(7);
  expect(c.doTheDoodoo(4)).toBe(11);
});
