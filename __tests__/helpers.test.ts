import {capitalize, truncate} from '../src/utils/helpers';

describe('capitalize', () => {
  it('capitalizes the first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('returns empty string unchanged', () => {
    expect(capitalize('')).toBe('');
  });
});

describe('truncate', () => {
  it('truncates long strings with ellipsis', () => {
    expect(truncate('Hello World', 5)).toBe('Hello...');
  });

  it('returns short strings unchanged', () => {
    expect(truncate('Hi', 5)).toBe('Hi');
  });

  it('returns a string whose length equals maxLength unchanged', () => {
    expect(truncate('Hello', 5)).toBe('Hello');
  });

  it('trims trailing whitespace before appending the ellipsis', () => {
    expect(truncate('Hello World', 6)).toBe('Hello...');
  });

  it('treats a negative maxLength like zero', () => {
    expect(truncate('Hello World', -3)).toBe('...');
  });
});
