import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

export default function TimerComponent() {
  const [seconds, setSeconds] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev: number) => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // Cleanup
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 30 }}>Elapsed Time: {seconds}s</Text>
    </View>
  );
}