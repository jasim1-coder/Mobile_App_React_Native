import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency, truncateText } from '../utils/helpers';

const CartItem = ({ item, onIncrement, onDecrement, onRemove }) => {
  const { product, quantity } = item;

  return (
    <View style={styles.container}>
      {/* Product Image */}
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Product Details */}
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={2}>
          {truncateText(product.title, 40)}
        </Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>

        {/* Quantity Controls */}
        <View style={styles.qtyRow}>
          <View style={styles.qtyControls}>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={onDecrement}
              activeOpacity={0.7}
            >
              <Ionicons name="remove" size={16} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{quantity}</Text>

            <TouchableOpacity
              style={[styles.qtyButton, styles.qtyButtonActive]}
              onPress={onIncrement}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={16} color={COLORS.textWhite} />
            </TouchableOpacity>
          </View>

          <Text style={styles.lineTotal}>
            {formatCurrency(product.price * quantity)}
          </Text>
        </View>
      </View>

      {/* Remove Button */}
      <TouchableOpacity
        style={styles.removeButton}
        onPress={onRemove}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="trash-outline" size={18} color={COLORS.error} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  imageWrap: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.md,
    backgroundColor: '#FAFAFE',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  price: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonActive: {
    backgroundColor: COLORS.primary,
  },
  qtyText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    minWidth: 20,
    textAlign: 'center',
  },
  lineTotal: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  removeButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
  },
});

export default CartItem;
