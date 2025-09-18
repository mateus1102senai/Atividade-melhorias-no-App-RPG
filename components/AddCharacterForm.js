import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AddCharacterForm({ onAddCharacter }) {
  const [newCharacter, setNewCharacter] = useState("");

  const handleAddCharacter = () => {
    if (newCharacter.trim() === "") {
      Alert.alert("⚠️ Atenção", "Por favor, digite um nome épico para o personagem!");
      return;
    }
    onAddCharacter(newCharacter);
    setNewCharacter("");
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="🎭 Digite o nome do herói..."
            placeholderTextColor="rgba(255, 255, 255, 0.6)"
            value={newCharacter}
            onChangeText={setNewCharacter}
            onSubmitEditing={handleAddCharacter}
          />
        </View>
        <TouchableOpacity 
          style={styles.buttonContainer} 
          onPress={handleAddCharacter}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#FF6B6B', '#FF8E53']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.button}
          >
            <Text style={styles.buttonText}>⚔️</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },
  formContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputContainer: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  input: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
  buttonContainer: {
    borderRadius: 25,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
