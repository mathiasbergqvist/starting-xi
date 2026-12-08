// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ClubBadge } from './ClubBadge';

afterEach(cleanup);

describe('ClubBadge', () => {
  it('should expose the club crest as a labelled image', () => {
    render(<ClubBadge small />);

    expect(screen.getByRole('img', { name: 'Manchester United monogram' })).toBeTruthy();
  });
});
