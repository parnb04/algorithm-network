
import { describe, it, expect } from 'vitest';
import { binarySearch } from './binarysearch';

describe('Binary Search', () => {

  it('should find the target', () => {
      expect(binarySearch([10, 20, 30, 40, 50], 40)).toBe(3);
  })

  it('should return undefined if target is missing', () => {
    expect(binarySearch([10, 20, 30, 40], 60)).toBeUndefined();
  })

})

