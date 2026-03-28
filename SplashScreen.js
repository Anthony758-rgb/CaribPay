import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.brandBlock}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoMark}>$</Text>
        </View>
        <Text style={styles.brandText}>CaribPay</Text>
      </View>
      <ActivityIndicator style={styles.loader} size="large" color="#ffffff" />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0000F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBlock: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoMark: {
    color: '#0000F5',
    fontSize: 42,
    fontWeight: '900',
    lineHeight: 46,
  },
  brandText: {
    color: '#ffffff',
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  loader: {
    position: 'absolute',
    bottom: 58,
  },
});
