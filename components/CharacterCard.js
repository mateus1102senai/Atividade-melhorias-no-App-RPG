import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function CharacterCard({ item, onToggleRecruit, onRemove }) {
  return (
    <TouchableOpacity
      onPress={() => onToggleRecruit(item)}
      onLongPress={() => onRemove(item)}
      activeOpacity={0.8}
      style={styles.cardContainer}
    >
      <LinearGradient
        colors={item.recruited 
          ? ['rgba(76, 175, 80, 0.3)', 'rgba(139, 195, 74, 0.2)'] 
          : ['rgba(96, 125, 139, 0.3)', 'rgba(84, 110, 122, 0.2)']}
        style={styles.card}
      >
        <View style={styles.cardContent}>
          <View style={styles.nameContainer}>
            <Text style={[styles.characterText, item.recruited && styles.characterRecruitedText]}>
              {item.name}
            </Text>
            {item.recruited && (
              <View style={styles.recruitedBadge}>
                <Text style={styles.badgeText}>ATIVO</Text>
              </View>
            )}
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.status}>
              {item.recruited ? "🌟" : "�"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 12,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  nameContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  characterText: {
    fontSize: 18,
    color: "#E1E8ED",
    fontWeight: "600",
    marginBottom: 4,
  },
  characterRecruitedText: {
    color: "#4CAF50",
    fontWeight: "bold",
  },
  recruitedBadge: {
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statusContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  status: {
    fontSize: 24,
  },
});
