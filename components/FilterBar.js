import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function FilterBar({ filter, onFilterChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Filtrar:</Text>
      <TouchableOpacity
        style={[styles.filterButton, filter === 'all' && styles.activeFilter]}
        onPress={() => onFilterChange('all')}
      >
        <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>
          Todos
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.filterButton, filter === 'recruited' && styles.activeFilter]}
        onPress={() => onFilterChange('recruited')}
      >
        <Text style={[styles.filterText, filter === 'recruited' && styles.activeFilterText]}>
          Recrutados
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.filterButton, filter === 'available' && styles.activeFilter]}
        onPress={() => onFilterChange('available')}
      >
        <Text style={[styles.filterText, filter === 'available' && styles.activeFilterText]}>
          Disponíveis
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  label: {
    color: '#E69A28',
    fontWeight: 'bold',
    marginRight: 10,
    fontSize: 14,
  },
  filterButton: {
    backgroundColor: '#2C1810',
    borderWidth: 1,
    borderColor: '#58180D',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: '#58180D',
    borderColor: '#E69A28',
    borderWidth: 2,
  },
  filterText: {
    color: '#F4E4BC',
    fontSize: 12,
  },
  activeFilterText: {
    color: '#E69A28',
    fontWeight: 'bold',
  },
});
