import React, { useState, memo } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

// Define props type for ChildComponent
type ChildComponentProps = {
  text: string;
};

// Memoized child component with typed props
const ChildComponent = memo(({ text }: ChildComponentProps) => {
  console.log('Child rendered');
  return <Text style={{ marginTop: 20 }}>Child Text: {text}</Text>;
});

export default function MemoizedComponent() {
  const [count, setCount] = useState<number>(0);
  const [text, setText] = useState<string>('');

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Type here"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />
      <Button title="Increment" onPress={() => setCount(prev => prev + 1)} />
      <Text style={{ marginTop: 20 }}>Count: {count}</Text>
      <ChildComponent text={text} />
    </View>
  );
}
