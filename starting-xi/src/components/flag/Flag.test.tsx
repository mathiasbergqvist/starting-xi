// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Flag } from './Flag';

afterEach(cleanup);

describe('Flag', () => {
  it('should name the represented country for screen readers', () => {
    render(<Flag country="GB-ENG" label="England" />);

    expect(screen.getByRole('img', { name: 'England' })).toBeTruthy();
  });
});
