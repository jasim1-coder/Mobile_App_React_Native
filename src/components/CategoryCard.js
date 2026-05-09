import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const getCategoryIcon = (name) => {
  const n = name.toLowerCase();
  if (n.includes('smartphone')) return 'phone-portrait-outline';
  if (n.includes('tablet')) return 'tablet-portrait-outline';
  if (n.includes('watch')) return 'watch-outline';
  if (n.includes('headphone')) return 'headset-outline';
  if (n.includes('accessories')) return 'apps-outline';
  return 'grid-outline';
};

const CategoryCard = ({ category, isSelected, onPress }) => {
  const name = typeof category === 'object' ? category.name : category;
  
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={getCategoryIcon(name)}
          size={32}
          color={COLORS.primary}
        />
        {isSelected && <View style={styles.activeIndicator} />}
      </View>
      <Text style={[styles.name, isSelected && styles.nameSelected]} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: SPACING.xl,
    width: 80,
  },
  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  nameSelected: {
    color: COLORS.primary,
    fontWeight: '800',
  },
});

export default CategoryCard;
