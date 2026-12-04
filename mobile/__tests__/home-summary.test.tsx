import React from 'react';
import { screen, fireEvent } from '@testing-library/react-native';

import { HomeSummary } from '../components/home/HomeSummary';
import { renderWithProviders } from './testUtils';

describe('HomeSummary', () => {
  it('shows reports, what needs checking and medicines, with no score', async () => {
    await renderWithProviders(<HomeSummary reports={6} toCheck={2} medicines={3} onPress={jest.fn()} />);
    expect(screen.getByTestId('home-summary-reports').props.accessibilityLabel).toBe('6 Reports');
    expect(screen.getByTestId('home-summary-check').props.accessibilityLabel).toBe('2 To check');
    expect(screen.getByTestId('home-summary-medicines').props.accessibilityLabel).toBe('3 Medicines');
    expect(screen.queryByText(/score/i)).toBeNull();
  });

  it('shows a dash for an unknown count, never a guess', async () => {
    await renderWithProviders(<HomeSummary reports={null} toCheck={0} medicines={null} onPress={jest.fn()} />);
    expect(screen.getByTestId('home-summary-reports').props.accessibilityLabel).toBe('– Reports');
    expect(screen.getByTestId('home-summary-medicines').props.accessibilityLabel).toBe('– Medicines');
  });

  it('opens the records when pressed', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<HomeSummary reports={1} toCheck={0} medicines={0} onPress={onPress} />);
    fireEvent.press(screen.getByTestId('home-summary'));
    expect(onPress).toHaveBeenCalled();
  });
});
