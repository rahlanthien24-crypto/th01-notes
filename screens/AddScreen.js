import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function AddScreen({
  navigation,
  route,
  addNote,
  updateNote,
}) {
  const note = route.params?.note;

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      const message = 'Vui lòng nhập đầy đủ tiêu đề và nội dung!';

      if (Platform.OS === 'web') {
        window.alert(message);
      } else {
        Alert.alert('Thông báo', message);
      }

      return;
    }

    if (note) {
      updateNote(
        note.id,
        title.trim(),
        content.trim()
      );
    } else {
      addNote(
        title.trim(),
        content.trim()
      );
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>
          {note ? 'SỬA GHI CHÚ' : 'THÊM GHI CHÚ'}
        </Text>

        <Text style={styles.label}>Tiêu đề</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú..."
          placeholderTextColor="#888"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Nội dung</Text>

        <TextInput
          style={[styles.input, styles.contentInput]}
          placeholder="Nhập nội dung ghi chú..."
          placeholderTextColor="#888"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {note ? 'CẬP NHẬT GHI CHÚ' : 'LƯU GHI CHÚ'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>
            QUAY LẠI
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    color: '#D4AF37',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  label: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#222222',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 15,
    fontSize: 17,
    marginBottom: 20,
  },

  contentInput: {
    height: 200,
  },

  button: {
    backgroundColor: '#D4AF37',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 16,
    marginTop: 15,
    alignItems: 'center',
  },

  cancelText: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: 'bold',
  },
});