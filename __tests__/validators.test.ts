import {isValidEmail, isNotEmpty} from '../src/utils/validators';

describe('isValidEmail', () => {
  it('accepts a valid email', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('rejects an invalid email', () => {
    expect(isValidEmail('not-an-email')).toBe(false);
  });

  it('rejects an email containing whitespace', () => {
    expect(isValidEmail('user @example.com')).toBe(false);
  });

  it('rejects an email with no local part', () => {
    expect(isValidEmail('@example.com')).toBe(false);
  });

  it('rejects an email whose domain has no dot', () => {
    expect(isValidEmail('user@example')).toBe(false);
  });

  it('rejects domains with consecutive dots', () => {
    expect(isValidEmail('user@example..com')).toBe(false);
  });

  it('rejects domains with a leading or trailing dot', () => {
    expect(isValidEmail('user@.example.com')).toBe(false);
    expect(isValidEmail('user@example.com.')).toBe(false);
  });

  it('rejects local parts with leading, trailing or consecutive dots', () => {
    expect(isValidEmail('a..b@example.com')).toBe(false);
    expect(isValidEmail('.a@example.com')).toBe(false);
    expect(isValidEmail('a.@example.com')).toBe(false);
  });

  it('accepts dotted local parts', () => {
    expect(isValidEmail('first.last@example.com')).toBe(true);
  });

  it('accepts multi-label domains', () => {
    expect(isValidEmail('user@mail.example.co.uk')).toBe(true);
  });
});

describe('isNotEmpty', () => {
  it('returns false for whitespace-only strings', () => {
    expect(isNotEmpty('   ')).toBe(false);
  });

  it('returns false for an empty string', () => {
    expect(isNotEmpty('')).toBe(false);
  });

  it('returns true for non-empty strings', () => {
    expect(isNotEmpty('hello')).toBe(true);
  });
});
