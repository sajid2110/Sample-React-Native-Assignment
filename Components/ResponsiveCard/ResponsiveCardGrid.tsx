import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const cards = [
  { title: 'Card 1', description: 'This is card 1' },
  { title: 'Card 2', description: 'This is card 2' },
  { title: 'Card 3', description: 'This is card 3' },
  { title: 'Card 4', description: 'This is card 4' },
  { title: 'Card 5', description: 'This is card 5' },
  { title: 'Card 6', description: 'This is card 6' },
];

export default function ResponsiveCardGrid() {
  return (
    <View style={styles.container}>
      {cards.map((card, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.title}>{card.title}</Text>
          <Text>{card.description}</Text>
        </View>
      ))}
    </View>
  );
}

const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 60) / 2;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 50,
    padding: 10,
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    backgroundColor: '#f2f2f2',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
});
