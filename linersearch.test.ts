
import { describe, it, expect } from 'vitest';
import { linearSearch } from './linearsearch';
import values from './unsorted-decimal-array.json';

describe('Linear Search', () => {

  it('should find 694.76 at index 999', () => {
    expect(linearSearch(values, 694.76)).toBe(999);
  })

  it('should return undefined if target is missing', () => {
    expect(linearSearch(values, -99999)).toBeUndefined();
  })

})
