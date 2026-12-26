import {capitalize, truncate, formatTime} from '../src/utils/helpers';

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

describe('formatTime', () => {
  it('formats seconds as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(205)).toBe('3:25');
  });

  it('keeps both minute digits for tracks of 10 minutes or longer', () => {
    expect(formatTime(625)).toBe('10:25');
    expect(formatTime(3725)).toBe('62:05');
  });

  it('floors fractional seconds', () => {
    expect(formatTime(59.9)).toBe('0:59');
  });

  it('treats negative and non-finite values as zero', () => {
    expect(formatTime(-5)).toBe('0:00');
    expect(formatTime(NaN)).toBe('0:00');
  });
});
