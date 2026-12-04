import React from 'react';
import { screen } from '@testing-library/react-native';

import { PHONE_SIGN_IN_ENABLED } from '../config/signInFlag';
import { MobileSignInForm } from '../components/MobileSignInForm';
import { renderWithProviders } from './testUtils';

describe('Mobile number sign-in for beta', () => {
  it('ships switched off', () => {
    expect(PHONE_SIGN_IN_ENABLED).toBe(false);
  });

  it('shows the number field as Coming soon, with no Continue button', async () => {
    await renderWithProviders(<MobileSignInForm />);
    expect(screen.getByTestId('phone-coming-soon')).toBeTruthy();
    expect(screen.queryByTestId('send-otp')).toBeNull();
  });
});
