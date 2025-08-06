import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type GreetingCardProps = {
  name: string;
  message: string;
};

const GreetingCard = ({ name, message }: GreetingCardProps) => (
  <View style={styles.card}>
    <Text style={styles.name}>Hello, {name}!</Text>
    <Text>{message}</Text>
  </View>
);

export default function GreetingCardComponent() {
  return (
    <View style={styles.container}>
      <GreetingCard name="Alice" message="Hope you have a great day!" />
      <GreetingCard name="Bob" message="Welcome to the app!" />
      <GreetingCard name="Charlie" message="Good luck with your coding!" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 10,
    width: '80%',
    alignItems: 'center'
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 5
  }
});
