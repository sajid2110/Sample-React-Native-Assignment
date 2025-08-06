import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function SimpleCounterApp() {
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 40 }}>{count}</Text>
      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <View style={{ width: 20 }} />
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>
    </View>
  );
}