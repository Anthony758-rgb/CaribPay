import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function LoginScreen({ onGetStarted }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : undefined;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={keyboardBehavior}
    >
      <StatusBar style="light" />

      <View style={styles.contentWrap}>
        {/* Brand row */}
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoMark}>$</Text>
          </View>
          <Text style={styles.brandText}>CaribPay</Text>
        </View>

        {/* Login card */}
        <View style={styles.card}>
          <TextInput
            style={[styles.input, focusedField === 'email' && styles.inputFocused]}
            placeholder="Email Or mobile number"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <TextInput
            style={[styles.input, focusedField === 'password' && styles.inputFocused]}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <Pressable>
            <Text style={styles.forgotText}>Forgot Password ?</Text>
          </Pressable>

          <Pressable style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Login</Text>
          </Pressable>

          <Pressable style={styles.getStartedButton} onPress={onGetStarted}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0000F5',
    paddingHorizontal: 22,
    paddingTop: 52,
    paddingBottom: 24,
  },
  contentWrap: {
    flex: 1,
    justifyContent: 'center',
    transform: [{ translateY: -52 }],
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 10,
  },
  logoCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoMark: {
    color: '#0000F5',
    fontSize: 20,
    fontWeight: '900',
  },
  brandText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
  },
  card: {
    backgroundColor: '#e2e2e2',
    borderRadius: 22,
    padding: 22,
    gap: 14,
    overflow: 'hidden',
  },
  input: {
    backgroundColor: '#e6e6e6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111',
    borderWidth: 1,
    borderColor: '#d0d0d0',
  },
  inputFocused: {
    backgroundColor: '#e6e6e6',
    borderColor: '#c3c3c3',
  },
  forgotText: {
    color: '#0000F5',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  loginButton: {
    backgroundColor: '#0000F5',
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  getStartedButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#111111',
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 2,
  },
  getStartedText: {
    color: '#111111',
    fontSize: 18,
    fontWeight: '700',
  },
});
