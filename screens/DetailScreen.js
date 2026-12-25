import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({
  navigation,
  route,
  notes,
  deleteNote,
}) {
  const note = notes.find(
    (item) => item.id === route.params?.noteId
  );

  if (!note) {
    return (
      <View style={styles.container}>
        <Text style={styles.content}>
          Không tìm thấy ghi chú.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>CHI TIẾT GHI CHÚ</Text>

      <Text style={styles.subtitle}>NOTE APP • RAH LAN THIÊN</Text>

      <View style={styles.card}>
        <Text style={styles.label}>TIÊU ĐỀ</Text>
        <Text style={styles.title}>{note.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>NỘI DUNG</Text>
        <Text style={styles.content}>{note.content}</Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('Add', { note })}
      >
        <Text style={styles.editText}>SỬA GHI CHÚ</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>QUAY LẠI DANH SÁCH</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    padding: 20,
  },
  heading: {
    color: '#D4AF37',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 13,
    marginTop: 10,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#222222',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D4AF37',
    padding: 22,
    marginBottom: 25,
  },
  label: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#555555',
    marginVertical: 25,
  },
  content: {
    color: '#EEEEEE',
    fontSize: 18,
    lineHeight: 30,
    minHeight: 150,
  },
  editButton: {
    backgroundColor: '#D4AF37',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  editText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 30,
  },
  backText: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: 'bold',
  },
});