import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function SignupScreen({ onBack }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : undefined;

  return (
    <KeyboardAvoidingView style={styles.container} behavior={keyboardBehavior}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoMark}>$</Text>
          </View>
          <Text style={styles.brandText}>CaribPay</Text>
        </View>

        <View style={styles.card}>
          <TextInput
            style={[styles.input, focusedField === 'firstName' && styles.inputFocused]}
            placeholder="First Name"
            placeholderTextColor="#b7b7b7"
            value={firstName}
            onChangeText={setFirstName}
            onFocus={() => setFocusedField('firstName')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <TextInput
            style={[styles.input, focusedField === 'lastName' && styles.inputFocused]}
            placeholder="Last Name"
            placeholderTextColor="#b7b7b7"
            value={lastName}
            onChangeText={setLastName}
            onFocus={() => setFocusedField('lastName')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <TextInput
            style={[styles.input, focusedField === 'phone' && styles.inputFocused]}
            placeholder="Phone Number"
            placeholderTextColor="#b7b7b7"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <TextInput
            style={[styles.input, focusedField === 'password' && styles.inputFocused]}
            placeholder="Password"
            placeholderTextColor="#b7b7b7"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <TextInput
            style={[styles.input, focusedField === 'confirmPassword' && styles.inputFocused]}
            placeholder="Confirm Password"
            placeholderTextColor="#b7b7b7"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onFocus={() => setFocusedField('confirmPassword')}
            onBlur={() => setFocusedField(null)}
            underlineColorAndroid="transparent"
            cursorColor="#0000F5"
          />

          <Pressable onPress={onBack}>
            <Text style={styles.loginLink}>Already have an account? Login</Text>
          </Pressable>

          <Pressable style={styles.signUpButton}>
            <Text style={styles.signUpButtonText}>SignUp</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0000F5',
    paddingHorizontal: 22,
    paddingTop: 58,
    paddingBottom: 22,
  },
  scrollContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    marginBottom: 18,
    gap: 10,
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
    width: '100%',
    backgroundColor: '#f1f1f1',
    borderRadius: 22,
    padding: 20,
    gap: 14,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#ececec',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: '#111111',
    borderWidth: 1,
    borderColor: '#d8d8d8',
  },
  inputFocused: {
    backgroundColor: '#ececec',
    borderColor: '#bfc0c5',
  },
  loginLink: {
    color: '#0000F5',
    fontSize: 14,
    fontWeight: '600',
    marginTop: -2,
  },
  signUpButton: {
    backgroundColor: '#0000F5',
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  signUpButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});
