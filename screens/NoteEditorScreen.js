import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { getNotes, saveNotes } from '../utils/storage';

export default function NoteEditorScreen({ route, navigation }) {
  const note = route.params?.note || null;
  const [title, setTitle] = useState(note ? note.title : '');
  const [body, setBody] = useState(note ? note.body : '');

  const handleSave = async () => {
    const allNotes = await getNotes();
    if (note) {
      // Update existing
      const updatedNotes = allNotes.map(n => n.id === note.id ? { ...n, title, body, updatedAt: new Date() } : n);
      await saveNotes(updatedNotes);
    } else {
      // Create new
      const newNote = { id: Date.now(), title, body, updatedAt: new Date() };
      await saveNotes([...allNotes, newNote]);
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Note Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.body]}
        placeholder="Note Body"
        value={body}
        onChangeText={setBody}
        multiline
      />
      <Button title="Save" onPress={handleSave} />
      <Button title="Cancel" onPress={() => navigation.goBack()} color="gray" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10 },
  body: { height: 200 }
});
