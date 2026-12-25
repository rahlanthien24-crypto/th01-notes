import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function HomeScreen({ navigation, notes }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NOTE APP</Text>

      <Text style={styles.subtitle}>
        Rah Lan Thiên - CDCNTT18A30
      </Text>

      <Text style={styles.count}>
        Tổng số ghi chú: {notes.length}
      </Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() =>
              navigation.navigate('Detail', {
                noteId: item.id,
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Chưa có ghi chú nào.
          </Text>
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Add')}
      >
        <Text style={styles.buttonText}>
          + THÊM GHI CHÚ
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    padding: 20,
  },
  title: {
    color: '#D4AF37',
    fontSize: 34,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 8,
    marginBottom: 20,
  },
  count: {
    color: '#D4AF37',
    fontSize: 17,
    marginBottom: 20,
  },
  empty: {
    color: '#AAAAAA',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
  },
  button: {
    backgroundColor: '#D4AF37',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 