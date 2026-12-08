// @vitest-environment jsdom

import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PitchLines } from './PitchLines';

afterEach(cleanup);

describe('PitchLines', () => {
  it('should mark the decorative pitch drawing as hidden from assistive technology', () => {
    const { container } = render(<PitchLines />);

    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });
});
