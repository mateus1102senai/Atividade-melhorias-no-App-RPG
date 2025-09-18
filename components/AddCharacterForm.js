import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';

export default function AddCharacterForm({ onAddCharacter }) {
  const [newCharacter, setNewCharacter] = useState("");

  const handleAddCharacter = () => {
    if (newCharacter.trim() === "") {
      Alert.alert("Erro", "Por favor, digite um nome para o personagem.");
      return;
    }
    onAddCharacter(newCharacter);
    setNewCharacter("");
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="🎭 Nome do novo personagem..."
          placeholderTextColor="#8B4513"
          value={newCharacter}
          onChangeText={setNewCharacter}
          onSubmitEditing={handleAddCharacter}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddCharacter}>
          <Text style={styles.buttonText}>⚔️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#E69A28", // Dourado D&D
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#F4E4BC", // Pergaminho D&D
    color: "#1A0E0A",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#C5282F", // Vermelho D&D oficial
    padding: 12,
    borderRadius: 12,
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    borderWidth: 2,
    borderColor: "#E69A28", // Borda dourada D&D
  },
  buttonText: {
    color: "#E69A28", // Dourado D&D
    fontSize: 18,
    fontWeight: "bold",
  },
});
