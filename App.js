// App.js - Party RPG Premium Design
import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  Alert,
  LayoutAnimation,
  UIManager,
  Platform,
  ImageBackground,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Componentes
import Header from './components/Header';
import AddCharacterForm from './components/AddCharacterForm';
import CharacterCard from './components/CharacterCard';
import FilterBar from './components/FilterBar';
import Toast from './components/Toast';

// Ativar animações de layout no Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function App() {
  // Estados - variáveis que mudam
  const [characters, setCharacters] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'recruited', 'available'
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' });

  // Carregar dados quando app iniciar
  useEffect(() => {
    loadCharacters();
  }, []);

  // Filtrar personagens baseado no filtro selecionado
  const filteredCharacters = characters.filter(character => {
    if (filter === 'recruited') return character.recruited === 1;
    if (filter === 'available') return character.recruited === 0;
    return true; // 'all'
  });

  // Carregar personagens do storage
  async function loadCharacters() {
    try {
      const savedCharacters = await AsyncStorage.getItem('characters');
      if (savedCharacters) {
        setCharacters(JSON.parse(savedCharacters));
      } else {
        // Inserir personagens iniciais se não houver dados
        const initialCharacters = [
          { id: 1, name: "🧙‍♂️ Gandalf o Mago", recruited: 0 },
          { id: 2, name: "⚔️ Aragorn o Guerreiro", recruited: 1 },
          { id: 3, name: "🏹 Legolas o Arqueiro", recruited: 0 }
        ];
        setCharacters(initialCharacters);
        await AsyncStorage.setItem('characters', JSON.stringify(initialCharacters));
      }
    } catch (error) {
      console.error("Erro ao carregar personagens:", error);
    }
  }

  // Salvar personagens no storage
  async function saveCharacters(updatedCharacters) {
    try {
      await AsyncStorage.setItem('characters', JSON.stringify(updatedCharacters));
      setCharacters(updatedCharacters);
    } catch (error) {
      console.error("Erro ao salvar personagens:", error);
    }
  }

  // Mostrar toast de feedback
  const showToast = (message, type = 'info') => {
    setToast({ visible: true, message, type });
  };

  const hideToast = () => {
    setToast({ visible: false, message: '', type: 'info' });
  };

  // Adicionar novo personagem à party
  async function addCharacter(newCharacterName) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    const newId = Math.max(...characters.map(c => c.id), 0) + 1;
    const newChar = {
      id: newId,
      name: newCharacterName,
      recruited: 0
    };
    
    const updatedCharacters = [newChar, ...characters];
    await saveCharacters(updatedCharacters);
    showToast(`${newCharacterName} foi adicionado à party!`, 'success');
  }

  // Recrutar/dispensar personagem
  async function toggleRecruit(character) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    const updatedCharacters = characters.map(char => 
      char.id === character.id 
        ? { ...char, recruited: char.recruited ? 0 : 1 }
        : char
    );
    await saveCharacters(updatedCharacters);
    
    const status = character.recruited ? 'dispensado' : 'recrutado';
    showToast(`${character.name} foi ${status}!`, 'info');
  }

  // Remover personagem da party
  function removeCharacter(character) {
    Alert.alert("Remover Personagem", `Remover "${character.name}" da party?`, [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Remover", 
        style: "destructive",
        onPress: async () => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          const updatedCharacters = characters.filter(char => char.id !== character.id);
          await saveCharacters(updatedCharacters);
          showToast(`${character.name} foi removido da party!`, 'error');
        }
      }
    ]);
  }

  // Como mostrar cada personagem
  function renderCharacter({ item }) {
    return (
      <CharacterCard
        item={item}
        onToggleRecruit={toggleRecruit}
        onRemove={removeCharacter}
      />
    );
  }

  return (
    <LinearGradient
      colors={['#0F0C29', '#24243e', '#302b63']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <Toast
          visible={toast.visible}
          message={toast.message}
          type={toast.type}
          onHide={hideToast}
        />
        
        <Header />
        <AddCharacterForm onAddCharacter={addCharacter} />
        <FilterBar filter={filter} onFilterChange={setFilter} />

        {/* Lista de personagens */}
        <FlatList
          data={filteredCharacters}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderCharacter}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

// Estilos premium
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
});
