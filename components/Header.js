import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Header() {
  return (
    <View style={styles.headerContainer}>
      <LinearGradient
        colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={styles.titleContainer}
      >
        <Text style={styles.title}>🏰 PARTY RPG</Text>
      </LinearGradient>
      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>✨ Gerencie sua party épica ✨</Text>
        <Text style={styles.instructions}>
          🌟 Toque para recrutar • 🗑️ Segure para remover
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    marginBottom: 25,
    alignItems: 'center',
  },
  titleContainer: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginBottom: 15,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    color: "#FFFFFF",
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 4,
    letterSpacing: 2,
  },
  subtitleContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 5,
    color: "#E1E8ED",
    fontWeight: "600",
  },
  instructions: {
    fontSize: 12,
    textAlign: "center",
    color: "#B8C5D1",
    fontStyle: 'italic',
  },
});
