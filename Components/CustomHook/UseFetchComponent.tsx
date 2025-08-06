import React from 'react';
import { View, Text } from 'react-native';
import { useFetch } from './UseFetchHook';

export default function UseFetchComponent() {
  const { data, loading, error } = useFetch<any[]>('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <View style={{marginTop:100, padding: 10 }}>
      {data?.slice(0, 5).map((item) => (
        <Text key={item.id}>{item.title}</Text>
      ))}
    </View>
  );
}
