import React from 'react';
import { screen } from '@testing-library/react-native';

import { HEALTH_PLATFORMS_VISIBLE } from '../config/connectedFlag';
import ConnectedHealthScreen from '../app/connected/index';
import { renderWithAuth } from './testUtils';

describe('Health platforms section (parked for beta)', () => {
  it('is switched off', () => {
    expect(HEALTH_PLATFORMS_VISIBLE).toBe(false);
  });

  it('is not shown on Connected Health: no Platforms tab, no Apple Health card, no platform copy', async () => {
    await renderWithAuth(<ConnectedHealthScreen />);
    expect(screen.queryByText('Platforms')).toBeNull();
    expect(screen.queryByTestId('source-apple_health')).toBeNull();
    expect(screen.queryByTestId('devices-empty')).toBeNull();
    expect(screen.queryByTestId('sheet-coming')).toBeNull();
  });
});
