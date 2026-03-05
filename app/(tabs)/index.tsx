import React from 'react';
import { StyleSheet } from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import TodoScreen from './todo';

export default function HomeScreen() {

  return (
    <SafeAreaProvider style={{ flex: 1,padding: 20 }} >
      <TodoScreen />
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({});
