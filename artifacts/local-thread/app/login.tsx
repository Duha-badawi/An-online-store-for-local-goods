import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';

type ViewMode = 'login' | 'register';
type FieldErrors = {
  username?: string;
  email?: string;
  password?: string;
};

const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [mode, setMode] = useState<ViewMode>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState('');
  const isWide = width >= 760;
  const webTop = Platform.OS === 'web' ? 67 : 0;
  const webBottom = Platform.OS === 'web' ? 34 : 0;

  const changeMode = (nextMode: ViewMode) => {
    setMode(nextMode);
    setPassword('');
    setPasswordVisible(false);
    setErrors({});
    setFeedback('');
  };

  const submitPrototype = () => {
    const nextErrors: FieldErrors = {};
    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim();

    if (!normalizedUsername) nextErrors.username = 'Enter a sample username.';
    if (mode === 'register') {
      if (!normalizedEmail) {
        nextErrors.email = 'Enter a sample email address.';
      } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
        nextErrors.email = 'Use an email format such as name@example.com.';
      }
    }
    if (!password) {
      nextErrors.password = 'Enter a sample password.';
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters for this preview.`;
    }

    setPassword('');
    setPasswordVisible(false);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback('');
      return;
    }

    setFeedback('Prototype only — secure sign-in is not connected. Nothing was submitted and your cart is unchanged.');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <KeyboardAwareScrollViewCompat
        bottomOffset={64}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, webTop),
            paddingBottom: Math.max(insets.bottom, webBottom) + 28,
          },
        ]}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.nav, { borderBottomColor: colors.border }]}>
          <Pressable
            accessibilityLabel="Back to cart"
            accessibilityRole="button"
            hitSlop={10}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/cart')}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            testID="login-back"
          >
            <Feather name="arrow-left" size={21} color={colors.foreground} />
            <Text style={[styles.backText, { color: colors.foreground }]}>Cart</Text>
          </Pressable>
          <View style={styles.wordmarkRow}>
            <View style={[styles.brandDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.wordmark, { color: colors.foreground }]}>local thread</Text>
          </View>
        </View>

        <View style={[styles.previewBanner, { backgroundColor: colors.secondary }]}>
          <Feather name="eye" size={15} color={colors.primary} />
          <Text style={[styles.previewText, { color: colors.foreground }]}>
            Design preview — no accounts are created or purchases processed
          </Text>
        </View>

        <View style={[styles.layout, isWide && styles.layoutWide]}>
          <View style={[styles.intro, isWide && styles.introWide]}>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>MEMBERSHIP CONCEPT · 01</Text>
            <Text style={[styles.title, { color: colors.foreground }]}>
              Keep your local{'\n'}
              <Text style={[styles.titleAccent, { color: colors.ocean }]}>finds close.</Text>
            </Text>
            <Text style={[styles.introCopy, { color: colors.mutedForeground }]}>
              A visual study for a future account experience, designed to connect saved pieces and a shopping bag across visits.
            </Text>
            {isWide ? (
              <View style={[styles.cartPromise, { borderTopColor: colors.border }]}>
                <Feather name="shopping-bag" size={18} color={colors.primary} />
                <View style={styles.promiseCopy}>
                  <Text style={[styles.promiseTitle, { color: colors.foreground }]}>Your edit stays intact</Text>
                  <Text style={[styles.promiseBody, { color: colors.mutedForeground }]}>Nothing on this screen changes or clears your current cart.</Text>
                </View>
              </View>
            ) : null}
          </View>

          <View style={[styles.formCard, { backgroundColor: colors.inputBackground, borderColor: colors.border }, isWide && styles.formCardWide]}>
            <View accessibilityRole="tablist" style={[styles.tabs, { borderBottomColor: colors.border }]}>
              {(['login', 'register'] as ViewMode[]).map((item) => {
                const selected = mode === item;
                return (
                  <Pressable
                    accessibilityRole="tab"
                    accessibilityState={{ selected }}
                    key={item}
                    onPress={() => changeMode(item)}
                    style={[styles.tab, selected && { borderBottomColor: colors.primary }]}
                    testID={`auth-mode-${item}`}
                  >
                    <Text style={[styles.tabText, { color: selected ? colors.foreground : colors.mutedForeground }]}>
                      {item === 'login' ? 'Sign in' : 'Register'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.formBody}>
              <Text style={[styles.formTitle, { color: colors.foreground }]}>
                {mode === 'login' ? 'Welcome back.' : 'Link an email.'}
              </Text>
              <Text style={[styles.formCopy, { color: colors.mutedForeground }]}>
                {mode === 'login'
                  ? 'Preview how returning members could continue with their bag.'
                  : 'The registration concept shows how a username could be linked to an email account.'}
              </Text>
              <View style={[styles.sampleNotice, { backgroundColor: colors.secondary }]}>
                <Feather name="alert-circle" size={15} color={colors.primary} />
                <Text style={[styles.sampleNoticeText, { color: colors.foreground }]}>
                  Use sample values only. Never enter a real password or personal email.
                </Text>
              </View>

              <View style={styles.field}>
                <Text nativeID="username-label" style={[styles.label, { color: colors.foreground }]}>Username</Text>
                <View style={[styles.inputWrap, { borderColor: errors.username ? colors.destructive : colors.border, backgroundColor: colors.background }]}>
                  <Feather name="user" size={17} color={colors.mutedForeground} />
                  <TextInput
                    accessibilityLabelledBy="username-label"
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect={false}
                    onChangeText={(value) => {
                      setUsername(value);
                      if (errors.username) setErrors((current) => ({ ...current, username: undefined }));
                      setFeedback('');
                    }}
                    placeholder="sample_username"
                    placeholderTextColor={colors.mutedForeground}
                    returnKeyType="next"
                    selectionColor={colors.ocean}
                    style={[styles.input, { color: colors.foreground }]}
                    testID="auth-username"
                    value={username}
                  />
                </View>
                {errors.username ? <Text accessibilityRole="alert" style={[styles.error, { color: colors.destructive }]}>{errors.username}</Text> : null}
              </View>

              {mode === 'register' ? (
                <View style={styles.field}>
                  <Text nativeID="email-label" style={[styles.label, { color: colors.foreground }]}>Email</Text>
                  <View style={[styles.inputWrap, { borderColor: errors.email ? colors.destructive : colors.border, backgroundColor: colors.background }]}>
                    <Feather name="mail" size={17} color={colors.mutedForeground} />
                    <TextInput
                      accessibilityLabelledBy="email-label"
                      autoCapitalize="none"
                      autoComplete="off"
                      autoCorrect={false}
                      keyboardType="email-address"
                      onChangeText={(value) => {
                        setEmail(value);
                        if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                        setFeedback('');
                      }}
                      placeholder="sample@example.com"
                      placeholderTextColor={colors.mutedForeground}
                      returnKeyType="next"
                      selectionColor={colors.ocean}
                      style={[styles.input, { color: colors.foreground }]}
                      testID="auth-email"
                      value={email}
                    />
                  </View>
                  {errors.email ? <Text accessibilityRole="alert" style={[styles.error, { color: colors.destructive }]}>{errors.email}</Text> : null}
                </View>
              ) : null}

              <View style={styles.field}>
                <Text nativeID="password-label" style={[styles.label, { color: colors.foreground }]}>Password</Text>
                <View style={[styles.inputWrap, { borderColor: errors.password ? colors.destructive : colors.border, backgroundColor: colors.background }]}>
                  <Feather name="lock" size={17} color={colors.mutedForeground} />
                  <TextInput
                    accessibilityLabelledBy="password-label"
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect={false}
                    onChangeText={(value) => {
                      setPassword(value);
                      if (errors.password) setErrors((current) => ({ ...current, password: undefined }));
                      setFeedback('');
                    }}
                    onSubmitEditing={submitPrototype}
                    placeholder="8+ sample characters"
                    placeholderTextColor={colors.mutedForeground}
                    returnKeyType="done"
                    secureTextEntry={!passwordVisible}
                    selectionColor={colors.ocean}
                    style={[styles.input, { color: colors.foreground }]}
                    testID="auth-password"
                    value={password}
                  />
                  <Pressable
                    accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
                    accessibilityRole="button"
                    accessibilityState={{ checked: passwordVisible }}
                    hitSlop={10}
                    onPress={() => setPasswordVisible((current) => !current)}
                    style={({ pressed }) => [styles.visibilityButton, pressed && styles.pressed]}
                    testID="toggle-password-visibility"
                  >
                    <Feather name={passwordVisible ? 'eye-off' : 'eye'} size={18} color={colors.foreground} />
                  </Pressable>
                </View>
                {errors.password ? <Text accessibilityRole="alert" style={[styles.error, { color: colors.destructive }]}>{errors.password}</Text> : null}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={submitPrototype}
                style={({ pressed }) => [styles.submit, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
                testID="auth-submit"
              >
                <Text style={[styles.submitText, { color: colors.background }]}>
                  {mode === 'login' ? 'Preview sign in' : 'Preview registration'}
                </Text>
                <Feather name="arrow-right" size={17} color={colors.background} />
              </Pressable>

              {feedback ? (
                <View accessibilityLiveRegion="polite" accessibilityRole="alert" style={[styles.feedback, { borderColor: colors.ocean }]}>
                  <Feather name="info" size={17} color={colors.ocean} />
                  <Text style={[styles.feedbackText, { color: colors.foreground }]}>{feedback}</Text>
                </View>
              ) : null}

              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace('/cart')}
                style={({ pressed }) => [styles.returnButton, pressed && styles.pressed]}
                testID="return-to-cart"
              >
                <Feather name="shopping-bag" size={15} color={colors.primary} />
                <Text style={[styles.returnText, { color: colors.primary }]}>Return to cart</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  nav: { minHeight: 68, borderBottomWidth: StyleSheet.hairlineWidth, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 },
  backText: { fontFamily: 'Manrope_700Bold', fontSize: 12 },
  wordmarkRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandDot: { width: 8, height: 8, borderRadius: 4 },
  wordmark: { fontFamily: 'Fraunces_600SemiBold', fontSize: 18, letterSpacing: -0.5 },
  previewBanner: { minHeight: 44, paddingHorizontal: 20, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  previewText: { flexShrink: 1, fontFamily: 'DMMono_500Medium', fontSize: 9, lineHeight: 14, letterSpacing: 0.35, textAlign: 'center', textTransform: 'uppercase' },
  layout: { width: '100%', maxWidth: 1040, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 34, gap: 28 },
  layoutWide: { flexDirection: 'row', alignItems: 'flex-start', paddingTop: 58, gap: 64 },
  intro: { maxWidth: 580 },
  introWide: { flex: 1, paddingTop: 22 },
  eyebrow: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8 },
  title: { fontFamily: 'Fraunces_600SemiBold', fontSize: 42, lineHeight: 46, letterSpacing: -1.7, marginTop: 12 },
  titleAccent: { fontFamily: 'Fraunces_600SemiBold_Italic' },
  introCopy: { fontFamily: 'Manrope_400Regular', fontSize: 14, lineHeight: 22, marginTop: 16, maxWidth: 470 },
  cartPromise: { borderTopWidth: StyleSheet.hairlineWidth, marginTop: 34, paddingTop: 20, flexDirection: 'row', gap: 13, maxWidth: 400 },
  promiseCopy: { flex: 1 },
  promiseTitle: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  promiseBody: { fontFamily: 'Manrope_400Regular', fontSize: 11, lineHeight: 17, marginTop: 3 },
  formCard: { borderWidth: 1 },
  formCardWide: { width: 430, flexShrink: 0 },
  tabs: { minHeight: 54, flexDirection: 'row', borderBottomWidth: StyleSheet.hairlineWidth },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11 },
  formBody: { padding: 24 },
  formTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 28, letterSpacing: -0.8 },
  formCopy: { fontFamily: 'Manrope_400Regular', fontSize: 12, lineHeight: 18, marginTop: 7 },
  sampleNotice: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, padding: 12, marginTop: 18 },
  sampleNoticeText: { flex: 1, fontFamily: 'Manrope_500Medium', fontSize: 10, lineHeight: 15 },
  field: { marginTop: 18 },
  label: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.55, textTransform: 'uppercase', marginBottom: 7 },
  inputWrap: { minHeight: 51, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 14 },
  input: { flex: 1, minHeight: 49, paddingHorizontal: 11, paddingVertical: 10, fontFamily: 'Manrope_500Medium', fontSize: 14 },
  visibilityButton: { width: 48, minHeight: 49, alignItems: 'center', justifyContent: 'center' },
  error: { fontFamily: 'Manrope_500Medium', fontSize: 10, lineHeight: 15, marginTop: 5 },
  submit: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, paddingHorizontal: 16, marginTop: 22 },
  submitText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  feedback: { borderWidth: 1, padding: 13, flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 15 },
  feedbackText: { flex: 1, fontFamily: 'Manrope_500Medium', fontSize: 11, lineHeight: 17 },
  returnButton: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 },
  returnText: { fontFamily: 'Manrope_700Bold', fontSize: 11, textDecorationLine: 'underline' },
  pressed: { opacity: 0.6 },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.985 }] },
});