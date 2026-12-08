// @vitest-environment jsdom

import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Shirt } from './Shirt';

afterEach(cleanup);

describe('Shirt', () => {
  it('should draw a shirt number when one is provided', () => {
    const { container } = render(<Shirt number={11} />);

    expect(container.querySelector('svg text')?.textContent).toBe('11');
  });
});
