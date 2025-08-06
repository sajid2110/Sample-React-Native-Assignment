import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';

export default function InputHandling() {
  const [name, setName] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, width: '100%', padding: 10, marginBottom: 10 }}
      />
      <Button title="Submit" onPress={() => setSubmitted(true)} />
      {submitted && <Text style={{ marginTop: 20 }}>Hello, {name}!</Text>}
    </View>
  );
}
