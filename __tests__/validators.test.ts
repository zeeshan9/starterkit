import {isValidEmail, isNotEmpty} from '../src/utils/validators';

describe('isValidEmail', () => {
  it('accepts a valid email', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('rejects an invalid email', () => {
    expect(isValidEmail('not-an-email')).toBe(false);
  });
});

describe('isNotEmpty', () => {
  it('returns false for whitespace-only strings', () => {
    expect(isNotEmpty('   ')).toBe(false);
  });

  it('returns true for non-empty strings', () => {
    expect(isNotEmpty('hello')).toBe(true);
  });
});
