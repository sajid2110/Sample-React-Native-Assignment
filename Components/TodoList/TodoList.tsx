import React, { useState } from 'react';
import { View, TextInput, Button, Text, FlatList, TouchableOpacity } from 'react-native';

type TodoItem = {
  id: string;
  text: string;
};

export default function TodoList() {
  const [todo, setTodo] = useState<string>('');
  const [list, setList] = useState<TodoItem[]>([]);

  const addTodo = (): void => {
    if (todo.trim()) {
      setList([...list, { id: Date.now().toString(), text: todo }]);
      setTodo('');
    }
  };

  const deleteTodo = (id: string): void => {
    setList(list.filter(item => item.id !== id));
  };

  return (
    <View style={{ marginTop:50, padding: 20, flex: 1 }}>
      <TextInput
        placeholder="Enter todo"
        value={todo}
        onChangeText={setTodo}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button title="Add" onPress={addTodo} />
      <FlatList
        data={list}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
            <Text>{item.text}</Text>
            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <Text style={{ color: 'red' }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
