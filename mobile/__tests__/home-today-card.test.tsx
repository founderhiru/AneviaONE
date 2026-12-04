import React from 'react';
import { screen, fireEvent } from '@testing-library/react-native';

import { TodayCard } from '../components/home/TodayCard';
import { renderWithProviders } from './testUtils';

const week = { averageSteps: 7000, averageDistanceKm: 5.2, averageActiveEnergyKcal: 430, averageHeartRate: 71, averageSleepMinutes: 390, restingHeartRate: 62, workouts: 1, daysWithSteps: 7, nightsWithSleep: 6, from: '', to: '', readAt: '' };
const handlers = () => ({ onReports: jest.fn(), onMedicines: jest.fn(), onAppleHealth: jest.fn() });

describe('TodayCard', () => {
  it('shows reports, what needs checking and medicines, with no score', async () => {
    await renderWithProviders(<TodayCard reports={4} toCheck={2} medicines={3} apple={null} {...handlers()} />);
    expect(screen.getByText('2 to check')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
    expect(screen.queryByText(/score/i)).toBeNull();
    expect(screen.queryByTestId('today-apple-health')).toBeNull();
  });

  it('shows a dash, not a guess, when a count is not known yet', async () => {
    await renderWithProviders(<TodayCard reports={null} toCheck={0} medicines={null} apple={null} {...handlers()} />);
    expect(screen.getAllByText('–').length).toBe(2);
    expect(screen.getByText('Nothing to check')).toBeTruthy();
  });

  it('shows the Apple Health week only when it is connected on this iPhone', async () => {
    const h = handlers();
    await renderWithProviders(<TodayCard reports={1} toCheck={0} medicines={0} apple={{ connected: true, week }} {...h} />);
    expect(screen.getByText('7,000 steps a day · 6 h 30 min sleep a night')).toBeTruthy();
    fireEvent.press(screen.getByTestId('today-apple-health'));
    expect(h.onAppleHealth).toHaveBeenCalled();
  });

  it('does not show Apple Health when it is not connected', async () => {
    await renderWithProviders(<TodayCard reports={1} toCheck={0} medicines={0} apple={{ connected: false, week: null }} {...handlers()} />);
    expect(screen.queryByTestId('today-apple-health')).toBeNull();
  });

  it('opens the right screens from each row', async () => {
    const h = handlers();
    await renderWithProviders(<TodayCard reports={1} toCheck={0} medicines={0} apple={null} {...h} />);
    fireEvent.press(screen.getByTestId('today-reports'));
    fireEvent.press(screen.getByTestId('today-medicines'));
    expect(h.onReports).toHaveBeenCalled();
    expect(h.onMedicines).toHaveBeenCalled();
  });
});
