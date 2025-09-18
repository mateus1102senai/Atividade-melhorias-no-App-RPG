import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function FilterBar({ filter, onFilterChange }) {
  const filters = [
    { key: 'all', label: 'Todos', icon: '👥', colors: ['#667eea', '#764ba2'] },
    { key: 'recruited', label: 'Ativos', icon: '⭐', colors: ['#4CAF50', '#45a049'] },
    { key: 'available', label: 'Disponíveis', icon: '💫', colors: ['#FF9800', '#F57C00'] },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>🔍 Filtrar Party:</Text>
      <View style={styles.filtersRow}>
        {filters.map((filterItem) => (
          <TouchableOpacity
            key={filterItem.key}
            onPress={() => onFilterChange(filterItem.key)}
            activeOpacity={0.8}
            style={styles.filterContainer}
          >
            <LinearGradient
              colors={filter === filterItem.key ? filterItem.colors : ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
              style={[styles.filterButton, filter === filterItem.key && styles.activeFilter]}
            >
              <Text style={styles.filterIcon}>{filterItem.icon}</Text>
              <Text style={[
                styles.filterText, 
                filter === filterItem.key && styles.activeFilterText
              ]}>
                {filterItem.label}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: '#E1E8ED',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
  },
  filterContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  filterButton: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  activeFilter: {
    elevation: 6,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  filterIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  filterText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  activeFilterText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
