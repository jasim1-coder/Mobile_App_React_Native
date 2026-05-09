import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity,
  StyleSheet, Dimensions, LayoutAnimation, UIManager, Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist } from '../store/wishlistSlice';
import useProducts from '../hooks/useProducts';
import useCart from '../hooks/useCart';
import RatingStars from '../components/RatingStars';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { showToast } from '../store/uiSlice';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency, capitalizeWords, getRandomDiscount } from '../utils/helpers';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const { width } = Dimensions.get('window');

const ACCORDION_SECTIONS = {
  DESCRIPTION: 'description',
  SPECS: 'specs'
};

const ProductDetailScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const dispatch = useDispatch();
  const { selectedProduct, detailStatus, error, loadProductById, clearProduct } = useProducts();
  const { addItem, isInCart } = useCart();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('#1C1C1C');
  const [expandedSection, setExpandedSection] = useState(ACCORDION_SECTIONS.DESCRIPTION);

  useEffect(() => {
    loadProductById(productId);
    return () => clearProduct();
  }, [productId]);

  const product = selectedProduct;
  const isWishlisted = product ? wishlistItems.some((i) => i.id === product.id) : false;
  const inCart = product ? isInCart(product.id) : false;
  const discount = product ? getRandomDiscount(product.id) : null;
  const [selectedStorage, setSelectedStorage] = useState('128GB');
  
  const colors = ['#1C1C1C', '#E3E4E5', '#F5E6D3', '#2C3E50'];

  const getStorageOptions = (category) => {
    if (category === 'Accessories') return null;
    if (category === 'MacBook') return ['512GB', '1TB', '2TB'];
    return ['128GB', '256GB', '512GB', '1TB'];
  };

  const storageOptions = product ? getStorageOptions(product.category) : null;

  const getDynamicSpecs = (category) => {
    if (category === 'Accessories') {
      return [
        { label: 'Type', value: 'Wireless Over-Ear / In-Ear' },
        { label: 'Battery', value: 'Up to 30 hours' },
        { label: 'Connectivity', value: 'Bluetooth 5.3' },
        { label: 'Features', value: 'Active Noise Cancellation' },
      ];
    }
    if (category === 'MacBook') {
      return [
        { label: 'Display', value: '14.2" Liquid Retina XDR' },
        { label: 'Processor', value: 'Apple Silicon' },
        { label: 'Memory', value: '16GB / 32GB Unified' },
        { label: 'Battery', value: 'Up to 22 hours' },
      ];
    }
    return [
      { label: 'Display', value: '6.7" OLED / AMOLED' },
      { label: 'Processor', value: 'Flagship Octa-core' },
      { label: 'Battery', value: 'Up to 29 hours' },
      { label: 'Network', value: '5G Capable' },
    ];
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    if (!isLoggedIn) {
      dispatch(showToast({ message: 'Login required to add items to cart!', type: 'error' }));
      navigation.navigate('Login');
      return;
    }

    addItem(product, quantity);
    dispatch(showToast({ message: `${product.title} added to cart! 🛒`, type: 'success' }));
    setQuantity(1); // Reset after adding
  };

  const toggleSection = (section) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (detailStatus === 'loading') return <LoadingSpinner message="Loading product..." />;
  if (detailStatus === 'failed') return <ErrorMessage message={error} onRetry={() => loadProductById(productId)} />;
  if (!product) return <LoadingSpinner />;

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageSection}>
          {discount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{discount}% OFF</Text>
            </View>
          )}
          <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="contain" />
        </View>

        <View style={styles.infoSection}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{capitalizeWords(product.category)}</Text>
          </View>
          <Text style={styles.title}>{product.title}</Text>
          <View style={styles.ratingRow}>
            <RatingStars rating={product.rating?.rate} size={18} />
            <Text style={styles.ratingText}>{product.rating?.rate} ({product.rating?.count} reviews)</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatCurrency(product.price)}</Text>
            {discount && <Text style={styles.originalPrice}>{formatCurrency(product.price / (1 - discount / 100))}</Text>}
          </View>
          
          <View style={styles.divider} />
          
          {/* Color Options */}
          <Text style={styles.descLabel}>Select Color</Text>
          <View style={styles.colorRow}>
            {colors.map((color, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.colorOuter, selectedColor === color && styles.colorOuterActive]}
                onPress={() => setSelectedColor(color)}
              >
                <View style={[styles.colorInner, { backgroundColor: color }]} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Storage Options */}
          {storageOptions && (
            <>
              <Text style={styles.descLabel}>Select Storage</Text>
              <View style={styles.storageRow}>
                {storageOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.storageItem, selectedStorage === opt && styles.storageItemActive]}
                    onPress={() => setSelectedStorage(opt)}
                  >
                    <Text style={[styles.storageText, selectedStorage === opt && styles.storageTextActive]}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          <View style={styles.divider} />
          
          {/* Accordion Description */}
          <TouchableOpacity style={styles.accordionHeader} onPress={() => toggleSection(ACCORDION_SECTIONS.DESCRIPTION)}>
            <Text style={styles.descLabel}>Description</Text>
            <Ionicons name={expandedSection === ACCORDION_SECTIONS.DESCRIPTION ? 'chevron-up' : 'chevron-down'} size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          {expandedSection === ACCORDION_SECTIONS.DESCRIPTION && (
            <Text style={styles.desc}>{product.description}</Text>
          )}
          
          <View style={styles.divider} />

          {/* Accordion Specs */}
          <TouchableOpacity style={styles.accordionHeader} onPress={() => toggleSection(ACCORDION_SECTIONS.SPECS)}>
            <Text style={styles.descLabel}>Technical Specifications</Text>
            <Ionicons name={expandedSection === ACCORDION_SECTIONS.SPECS ? 'chevron-up' : 'chevron-down'} size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          {expandedSection === ACCORDION_SECTIONS.SPECS && (
            <View style={styles.specsGrid}>
              {getDynamicSpecs(product.category).map((spec, i) => (
                <View key={i} style={styles.specItem}>
                  <Text style={styles.specLabel}>{spec.label}</Text>
                  <Text style={styles.specValue}>{spec.value}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.features}>
            {[
              { icon: 'shield-checkmark-outline', text: 'Genuine', color: COLORS.success },
              { icon: 'car-outline', text: 'Free Delivery', color: COLORS.primary },
              { icon: 'refresh-outline', text: 'Easy Returns', color: COLORS.warning },
            ].map((f, i) => (
              <View key={i} style={styles.featureItem}>
                <Ionicons name={f.icon} size={22} color={f.color} />
                <Text style={styles.featureText}>{f.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.qtyBtn}>
            <Ionicons name="remove" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={styles.qtyBtn}>
            <Ionicons name="add" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.wishlistBtn} 
          onPress={() => {
            if (!isLoggedIn) {
              dispatch(showToast({ message: 'Login to save items to your wishlist!', type: 'info' }));
              navigation.navigate('Login');
              return;
            }
            dispatch(toggleWishlist(product));
          }} 
          activeOpacity={0.8}
        >
          <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={24} color={isWishlisted ? COLORS.heart : COLORS.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.cartBtn, inCart && styles.inCartBtn]} onPress={handleAddToCart} activeOpacity={0.9}>
          <Ionicons name={inCart ? 'checkmark-circle' : 'cart-outline'} size={22} color={COLORS.textWhite} />
          <Text style={styles.cartBtnText}>{inCart ? 'Added to Cart' : 'Add to Cart'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  imageSection: { width: '100%', height: width * 0.85, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', paddingVertical: SPACING.xxl },
  productImage: { width: '60%', height: '85%' },
  discountBadge: { position: 'absolute', top: SPACING.lg, left: SPACING.lg, backgroundColor: COLORS.secondary, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADIUS.sm, zIndex: 2 },
  discountText: { color: COLORS.textWhite, fontSize: FONT_SIZES.sm, fontWeight: '700' },
  infoSection: { padding: SPACING.xxl, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: COLORS.background, marginTop: -20 },
  categoryBadge: { alignSelf: 'flex-start', backgroundColor: '#EEF0FF', paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADIUS.pill, marginBottom: SPACING.md },
  categoryText: { fontSize: FONT_SIZES.xs, fontWeight: '700', color: COLORS.primary, letterSpacing: 0.5 },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.textPrimary, lineHeight: 30, marginBottom: SPACING.md },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.lg },
  ratingText: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginBottom: SPACING.lg },
  price: { fontSize: FONT_SIZES.xxxl, fontWeight: '800', color: COLORS.textPrimary },
  originalPrice: { fontSize: FONT_SIZES.lg, color: COLORS.textLight, textDecorationLine: 'line-through' },
  colorRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.xl },
  colorOuter: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: 'transparent', justifyContent: 'center', alignItems: 'center' },
  colorOuterActive: { borderColor: COLORS.primary },
  colorInner: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: COLORS.borderLight },
  storageRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.xl, flexWrap: 'wrap' },
  storageItem: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.background },
  storageItemActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  storageText: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  storageTextActive: { color: COLORS.textWhite },
  divider: { height: 1, backgroundColor: COLORS.borderLight, marginVertical: SPACING.md },
  accordionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: SPACING.sm },
  descLabel: { fontSize: FONT_SIZES.lg, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  desc: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, lineHeight: 22, marginTop: SPACING.sm, paddingBottom: SPACING.md },
  specsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md, marginTop: SPACING.sm, paddingBottom: SPACING.md },
  specItem: { width: '47%', backgroundColor: COLORS.surface, padding: SPACING.md, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.borderLight },
  specLabel: { fontSize: FONT_SIZES.xs, color: COLORS.textLight, marginBottom: 4 },
  specValue: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.textPrimary },
  features: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: SPACING.lg, marginBottom: SPACING.xxl },
  featureItem: { alignItems: 'center', gap: SPACING.xs },
  featureText: { fontSize: FONT_SIZES.xs, fontWeight: '600', color: COLORS.textSecondary },
  bottomBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACING.lg, paddingVertical: SPACING.lg, paddingBottom: 40, backgroundColor: COLORS.background, borderTopWidth: 1, borderTopColor: COLORS.borderLight, gap: SPACING.sm },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, paddingHorizontal: SPACING.sm, paddingVertical: SPACING.sm, borderWidth: 1, borderColor: COLORS.borderLight },
  qtyBtn: { padding: SPACING.xs },
  qtyText: { fontSize: FONT_SIZES.md, fontWeight: 'bold', marginHorizontal: SPACING.md, width: 20, textAlign: 'center' },
  wishlistBtn: { width: 50, height: 50, borderRadius: RADIUS.lg, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.borderLight },
  cartBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, height: 50, borderRadius: RADIUS.lg, gap: SPACING.sm, ...SHADOWS.medium },
  inCartBtn: { backgroundColor: COLORS.success },
  cartBtnText: { color: COLORS.textWhite, fontSize: FONT_SIZES.md, fontWeight: '800' },
});

export default ProductDetailScreen;
