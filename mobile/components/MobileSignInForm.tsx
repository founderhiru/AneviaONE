import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { DEFAULT_PHONE_COUNTRY, nationalDigits, toInternational, type PhoneCountry } from '../config/phoneCountries';
import { BRAND_TYPE, SHEET } from '../design/brandSurface';
import { useSingleFlight } from '../hooks/useSingleFlight';
import { authService } from '../services/auth/authService';
import { AuthButton } from './AuthButton';
import { SIGN_IN_FALLBACK_ERROR } from './AuthScreen';
import { PHONE_SIGN_IN_ENABLED } from '../config/signInFlag';
import { PhoneNumberField } from './PhoneNumberField';
import { SignInDivider, SignInMethodRow } from './SignInMethods';

/**
 * THE sign-in form — the only one in the app. It lives in Welcome's white
 * sheet; every signed-out entry point opens Welcome (openAuth), so everyone
 * signs in here.
 *
 *   Log in or sign up
 *   [ 🇮🇳 ▾ ] [ +91  Enter mobile number ]
 *   [ Continue ]                 ← one action: a known number logs in,
 *   ── or continue with ──          a new one signs up, via the same code
 *   Google | Apple* | Email      * only when the Apple provider is on
 *
 * Continue sends the code through the existing Mobile OTP service and opens
 * the existing code step. One send at a time; errors are shown plainly and
 * clear when the number is edited. Nothing about the number or code is logged.
 */
export function MobileSignInForm() {
  const singleFlight = useSingleFlight();
  const [country, setCountry] = useState<PhoneCountry>(DEFAULT_PHONE_COUNTRY);
  /** National digits only; the dial code comes from `country`. */
  const [digits, setDigits] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>();
  const [pending, setPending] = useState(false);
  const international = PHONE_SIGN_IN_ENABLED ? toInternational(digits, country) : undefined;

  function handleContinue() {
    return singleFlight(async () => {
      if (!international) {
        setErrorText(`Enter a valid ${country.nationalLength}-digit mobile number.`);
        return;
      }
      setErrorText(undefined);
      setPending(true);
      try {
        const result = await authService.sendMobileOtp(international);
        if (!result.success) {
          setErrorText(result.errorMessage);
          return;
        }
        router.push({ pathname: '/(auth)/otp', params: { mobileNumber: international } });
      } catch {
        setErrorText(SIGN_IN_FALLBACK_ERROR);
      } finally {
        setPending(false);
      }
    });
  }

  return (
    <View style={styles.form} testID="mobile-sign-in-form">
      <View style={styles.heading}>
        <Text style={styles.label} accessibilityRole="header">
          Log in or sign up
        </Text>
        {PHONE_SIGN_IN_ENABLED ? null : (
          <View style={styles.tag} testID="phone-coming-soon">
            <Text style={styles.tagText}>Coming soon</Text>
          </View>
        )}
      </View>
      <View pointerEvents={PHONE_SIGN_IN_ENABLED ? 'auto' : 'none'} style={PHONE_SIGN_IN_ENABLED ? undefined : styles.disabled} accessibilityState={{ disabled: !PHONE_SIGN_IN_ENABLED }}>
      <PhoneNumberField
        country={country}
        onCountryChange={(next) => {
          setCountry(next);
          setDigits((current) => nationalDigits(current, next));
        }}
        value={digits}
        onChangeText={(next) => {
          setDigits(next);
          setErrorText(undefined);
        }}
        hasError={Boolean(errorText)}
        onSubmit={international ? handleContinue : undefined}
      />
      </View>
      {errorText ? (
        <Text style={styles.error} accessibilityRole="alert" accessibilityLiveRegion="polite" testID="auth-error">
          {errorText}
        </Text>
      ) : null}
      {PHONE_SIGN_IN_ENABLED ? <AuthButton variant="emerald" label="Continue" onPress={handleContinue} loading={pending} disabled={!international} testID="send-otp" /> : null}
      <SignInDivider surface="sheet" />
      <SignInMethodRow surface="sheet" />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 10 },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  disabled: { opacity: 0.45 },
  tag: { backgroundColor: '#E6F2EC', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  tagText: { ...BRAND_TYPE.fine, fontSize: 12, color: SHEET.emerald, fontWeight: '600' },
  label: { ...BRAND_TYPE.button, fontSize: 15, color: SHEET.ink },
  error: { ...BRAND_TYPE.fine, fontSize: 14, color: '#B42318' },
});
