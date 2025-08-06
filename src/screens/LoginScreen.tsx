// screens/LoginScreen.tsx
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import LoginForm from '../components/LoginForm';

const LoginScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login!</Text>
      <LoginForm />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
});
