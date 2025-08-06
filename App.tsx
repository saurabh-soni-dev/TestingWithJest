import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import UserListScreen from './src/screens/UserListScreen';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <UserListScreen />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});
