import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Học React Native',
      content: 'Tìm hiểu về component, useState và FlatList.',
    },
    {
      id: '2',
      title: 'Kế hoạch học tập',
      content: 'Hoàn thành bài TH01, TH02 và TH03.',
    },
    {
      id: '3',
      title: 'Thông tin sinh viên',
      content: 'Rah Lan Thiên - CDCNTT18A30',
    },
  ]);

  const addNote = (title, content) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      content,
    };

    setNotes((previous) => [newNote, ...previous]);
  };

  const updateNote = (id, title, content) => {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === id
          ? { ...note, title, content }
          : note
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );
  };

  return (
    <NavigationContainer>
      <StatusBar style="light" />

      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#101010',
          },
          headerTintColor: '#D4AF37',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerTitleAlign: 'center',
          contentStyle: {
            backgroundColor: '#101010',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          options={{ title: 'NOTE APP' }}
        >
          {(props) => (
            <HomeScreen
              {...props}
              notes={notes}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Add"
          options={{ title: 'Thêm / sửa ghi chú' }}
        >
          {(props) => (
            <AddScreen
              {...props}
              addNote={addNote}
              updateNote={updateNote}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Detail"
          options={{ title: 'Chi tiết ghi chú' }}
        >
          {(props) => (
            <DetailScreen
              {...props}
              notes={notes}
              deleteNote={deleteNote}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}