import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const SearchBar = ({ value, onChangeText, placeholder = 'Search products...' }) => {
  const [focused, setFocused] = useState(false);

  const clearSearch = () => {
    onChangeText('');
  };

  return (
    <View style={[
      styles.container, 
      focused && styles.containerFocused,
    ]}>
      <Ionicons 
        name="search-outline" 
        size={20} 
        color={focused ? COLORS.primary : COLORS.textSecondary} 
        style={styles.searchIcon}
      />
      
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        returnKeyType="search"
        selectionColor={COLORS.primary}
      />

      {value?.length > 0 && (
        <TouchableOpacity 
          onPress={clearSearch}
          style={styles.clearButton}
          activeOpacity={0.7}
        >
          <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
        </TouchableOpacity>
      )}

      {!value && !focused && (
        <View style={styles.micButton}>
          <Ionicons name="mic-outline" size={20} color={COLORS.primary} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9', // Soft light gray/blue
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    height: 52,
    borderWidth: 1,
    borderColor: 'transparent',
    ...SHADOWS.small,
  },
  containerFocused: {
    backgroundColor: COLORS.textWhite,
    borderColor: COLORS.primary + '30', // Transparent primary
    ...SHADOWS.medium,
  },
  searchIcon: {
    marginLeft: SPACING.xs,
    marginRight: SPACING.xs,
  },
  input: {
    flex: 1,
    paddingHorizontal: SPACING.xs,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
  clearButton: {
    padding: SPACING.xs,
  },
  micButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.textWhite,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
});

export default SearchBar;
