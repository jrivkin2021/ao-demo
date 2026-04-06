const { greet } = require('./greet');

describe('greet', () => {
  test('returns default greeting when no name provided', () => {
    expect(greet()).toBe('Hello, World!');
  });

  test('returns personalized greeting with provided name', () => {
    expect(greet('Alice')).toBe('Hello, Alice!');
  });

  test('handles empty string as name', () => {
    expect(greet('')).toBe('Hello, !');
  });
});
