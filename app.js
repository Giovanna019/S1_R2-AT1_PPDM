import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.caixa1}></View>
      <View style={styles.caixa2}></View>
      <View style={styles.caixa3}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  caixa1: {
    width: 80,
    height: 80,
    backgroundColor: '#D60270' 
  },

  caixa2: {
    width: 80,
    height: 80,
    backgroundColor: '#9B4F96'
  },

  caixa3: {
    width: 80,
    height: 80,
    backgroundColor: '#0038A8'
  }
});