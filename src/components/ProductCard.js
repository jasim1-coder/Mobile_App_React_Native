import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist } from '../store/wishlistSlice';
import { showToast } from '../store/uiSlice';
import RatingStars from './RatingStars';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency, truncateText, getRandomDiscount } from '../utils/helpers';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;

const ProductCard = ({ product, onPress, style, horizontal }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  const discount = getRandomDiscount(product.id);

  const handleWishlist = () => {
    if (!isLoggedIn) {
      dispatch(showToast({ message: 'Please login to save favorites!', type: 'info' }));
      return;
    }
    dispatch(toggleWishlist(product));
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        horizontal && styles.horizontalContainer,
        style
      ]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Wishlist Heart */}
      <TouchableOpacity
        style={styles.heartButton}
        onPress={handleWishlist}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={isWishlisted ? 'heart' : 'heart-outline'}
          size={20}
          color={isWishlisted ? COLORS.heart : COLORS.textLight}
        />
      </TouchableOpacity>

      {/* Discount Badge */}
      {discount && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{discount}%</Text>
        </View>
      )}

      {/* Product Image */}
      <View style={[styles.imageWrap, horizontal && styles.horizontalImageWrap]}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Product Info */}
      <View style={styles.info}>
        <Text style={styles.category}>
          {product.category?.toUpperCase()}
        </Text>
        <Text style={styles.title} numberOfLines={1}>
          {truncateText(product.title, horizontal ? 25 : 45)}
        </Text>

        <RatingStars rating={product.rating?.rate} size={10} />

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          {discount && !horizontal && (
            <Text style={styles.originalPrice}>
              {formatCurrency(product.price / (1 - discount / 100))}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    maxWidth: '48%',
    marginVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    ...SHADOWS.medium,
  },
  horizontalContainer: {
    width: 160,
    maxWidth: 160,
    marginRight: SPACING.md,
    marginVertical: 0,
    marginBottom: SPACING.md,
  },
  heartButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    zIndex: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  discountBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    zIndex: 10,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  discountText: {
    color: COLORS.primary,
    fontSize: 8,
    fontWeight: '800',
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.md,
  },
  horizontalImageWrap: {
    padding: SPACING.sm,
  },
  image: {
    width: '70%',
    height: '85%',
  },
  info: {
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  category: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  price: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  originalPrice: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },
});

export default ProductCard;
