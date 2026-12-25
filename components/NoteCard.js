import React from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.label}>GHI CHÚ</Text>

      <Text style={styles.title}>
        {note.title}
      </Text>

      <Text style={styles.content} numberOfLines={2}>
        {note.content}
      </Text>

      <Text style={styles.detail}>
        Xem chi tiết →
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 18,
    padding: 20,
    marginBottom: 15,
  },
  label: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  content: {
    color: '#BBBBBB',
    fontSize: 16,
    lineHeight: 24,
  },
  detail: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 15,
    textAlign: 'right',
  },
});