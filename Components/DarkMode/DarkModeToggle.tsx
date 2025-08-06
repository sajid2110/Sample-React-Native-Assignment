import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: darkMode ? '#222' : '#fff',
    },
    text: {
      color: darkMode ? '#fff' : '#000',
      fontSize: 20,
      marginTop: 10,
    },
  });

  return (
    <View style={styles.container}>
      <Switch value={darkMode} onValueChange={setDarkMode} />
      <Text style={styles.text}>Dark Mode is {darkMode ? 'On' : 'Off'}</Text>
    </View>
  );
}
