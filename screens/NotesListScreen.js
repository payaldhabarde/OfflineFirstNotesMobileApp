import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, RefreshControl, TouchableOpacity, StyleSheet } from 'react-native';
import { getNotes, saveNotes } from '../utils/storage';

export default function NotesListScreen({ navigation }) {
  const [notes, setNotes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    const storedNotes = await getNotes();
    setNotes(storedNotes);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNotes(); // future: sync with backend
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.note}
            onPress={() => navigation.navigate('NoteEditor', { note: item })}
          >
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text>{item.body}</Text>
          </TouchableOpacity>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <Button title="New Note" onPress={() => navigation.navigate('NoteEditor')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  note: { padding: 15, borderBottomWidth: 1, borderColor: '#ddd' },
  noteTitle: { fontWeight: 'bold' }
});
