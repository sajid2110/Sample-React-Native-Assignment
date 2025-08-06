import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function ToggleVisibility() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button
        title={visible ? 'Hide Details' : 'Show Details'}
        onPress={() => setVisible(!visible)}
      />
      {visible && (
        <Text style={{ marginTop: 20 }}>This is some sample description text.</Text>
      )}
    </View>
  );
}
