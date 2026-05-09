import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.lg * 3) / 2;

const PromoSection = ({ navigation, leftImage, rightImage }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.card}
        onPress={() => navigation.navigate('ShopTab')}
        activeOpacity={0.9}
      >
        {leftImage ? (
          <Image source={{ uri: leftImage }} style={styles.cardImage} resizeMode="cover" />
        ) : (
          <LinearGradient colors={['#4F46E5', '#3B82F6']} style={styles.cardImage} />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card}
        onPress={() => navigation.navigate('ShopTab')}
        activeOpacity={0.9}
      >
        {rightImage ? (
          <Image source={{ uri: rightImage }} style={styles.cardImage} resizeMode="cover" />
        ) : (
          <LinearGradient colors={['#EC4899', '#D946EF']} style={styles.cardImage} />
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  card: {
    flex: 1,
    height: 150,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    ...SHADOWS.medium,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
});

export default PromoSection;
