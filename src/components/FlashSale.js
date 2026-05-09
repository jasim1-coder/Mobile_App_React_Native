import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency } from '../utils/helpers';

const FlashSale = ({ product, onPress }) => {
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { h, m, s } = prev;
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!product) return null;

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={[COLORS.primary, '#6D1D2C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.leftContent}>
          <View style={styles.header}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>FLASH SALE</Text>
            </View>
            <View style={styles.timer}>
              <Text style={styles.timerText}>{`${timeLeft.h}:${timeLeft.m < 10 ? '0' : ''}${timeLeft.m}:${timeLeft.s < 10 ? '0' : ''}${timeLeft.s}`}</Text>
            </View>
          </View>
          
          <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{formatCurrency(product.price * 0.7)}</Text>
            <Text style={styles.oldPrice}>{formatCurrency(product.price)}</Text>
          </View>
          
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '65%' }]} />
          </View>
          <Text style={styles.soldText}>65% Sold</Text>
        </View>

        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
          <View style={styles.discountCircle}>
            <Text style={styles.discountText}>-30%</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    borderRadius: RADIUS.xxl,
    overflow: 'hidden',
    ...SHADOWS.large,
  },
  gradient: {
    flexDirection: 'row',
    padding: SPACING.xl,
    alignItems: 'center',
  },
  leftContent: {
    flex: 1.2,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  badge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '900',
  },
  timer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  timerText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '800',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  price: {
    color: COLORS.secondary,
    fontSize: 22,
    fontWeight: '900',
  },
  oldPrice: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    marginTop: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 3,
  },
  soldText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontWeight: '600',
  },
  imageContainer: {
    flex: 1,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '90%',
    height: '90%',
  },
  discountCircle: {
    position: 'absolute',
    top: -10,
    right: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  discountText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
  },
});

export default FlashSale;
