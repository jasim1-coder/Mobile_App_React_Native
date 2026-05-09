import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, TextInput, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { showToast } from '../store/uiSlice';
import useCart from '../hooks/useCart';
import CartItem from '../components/CartItem';
import EmptyState from '../components/EmptyState';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency } from '../utils/helpers';

const CartScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [promoInput, setPromoInput] = React.useState('');
  
  const { 
    items, 
    totalAmount, 
    totalItems, 
    promoCode, 
    discountAmount,
    promoStatus,
    promoError,
    increase, 
    decrease, 
    removeItem, 
    clear,
    applyPromo,
    removePromo,
  } = useCart();

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    applyPromo(promoInput);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      dispatch(showToast({ message: 'Please login to proceed with checkout!', type: 'info' }));
      navigation.navigate('Login');
      return;
    }
    
    if (items.length === 0) {
      Alert.alert('Cart Empty', 'Please add some products to your cart first.');
      return;
    }
    navigation.navigate('Checkout');
  };

  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Remove all items from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => clear() },
    ]);
  };

  if (items.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          subtitle="Looks like you haven't added anything yet. Start shopping!"
        />
        <View style={styles.emptyAction}>
          <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('ShopTab')} activeOpacity={0.9}>
            <Ionicons name="bag-outline" size={20} color={COLORS.textWhite} />
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const subtotal = totalAmount + discountAmount;

  return (
    <View style={styles.screen}>
      {/* Header Actions */}
      <View style={styles.headerRow}>
        <Text style={styles.itemCount}>{totalItems} item{totalItems > 1 ? 's' : ''} in cart</Text>
        <TouchableOpacity onPress={handleClearCart}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Cart Items */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id.toString()}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onIncrement={() => increase(item.product.id)}
            onDecrement={() => decrease(item.product.id)}
            onRemove={() => removeItem(item.product.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <View style={styles.promoSection}>
            <Text style={styles.promoTitle}>Have a Promo Code?</Text>
            <View style={[styles.promoInputContainer, promoError && styles.promoInputError]}>
              <TextInput
                style={styles.promoInput}
                placeholder="Enter code (e.g. FIRSTSTOP)"
                value={promoInput}
                onChangeText={setPromoInput}
                autoCapitalize="characters"
                editable={!promoCode}
              />
              <TouchableOpacity 
                style={[styles.applyBtn, (promoStatus === 'loading' || promoCode) && styles.applyBtnDisabled]}
                onPress={promoCode ? removePromo : handleApplyPromo}
                disabled={promoStatus === 'loading'}
              >
                {promoStatus === 'loading' ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <Text style={styles.applyBtnText}>{promoCode ? 'Remove' : 'Apply'}</Text>
                )}
              </TouchableOpacity>
            </View>
            {promoError && <Text style={styles.promoErrorText}>{promoError}</Text>}
            {promoCode && (
              <View style={styles.promoSuccessWrap}>
                <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
                <Text style={styles.promoSuccessText}>
                  Code {promoCode.code} applied!
                </Text>
              </View>
            )}
          </View>
        }
      />

      {/* Summary & Checkout */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>{formatCurrency(subtotal)}</Text>
        </View>
        
        {discountAmount > 0 && (
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: COLORS.success }]}>Discount</Text>
            <Text style={[styles.summaryValue, { color: COLORS.success }]}>-{formatCurrency(discountAmount)}</Text>
          </View>
        )}

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery</Text>
          <Text style={[styles.summaryValue, { color: COLORS.success }]}>FREE</Text>
        </View>
        <View style={styles.totalDivider} />
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(totalAmount)}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout} activeOpacity={0.9}>
          <Text style={styles.checkoutText}>Checkout Now</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.textWhite} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, paddingTop: 50 },
  itemCount: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, fontWeight: '600' },
  clearText: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.error },
  listContent: { paddingHorizontal: SPACING.lg, paddingBottom: 100 },
  emptyAction: { paddingHorizontal: SPACING.xxl, paddingBottom: 40 },
  shopBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, paddingVertical: SPACING.lg, borderRadius: RADIUS.lg, gap: SPACING.sm, ...SHADOWS.medium },
  shopBtnText: { color: COLORS.textWhite, fontSize: FONT_SIZES.lg, fontWeight: '700' },
  summaryBar: { backgroundColor: COLORS.background, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: SPACING.xxl, paddingBottom: 40, borderTopWidth: 1, borderTopColor: COLORS.borderLight, ...SHADOWS.large },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
  summaryLabel: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, fontWeight: '500' },
  summaryValue: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  totalDivider: { height: 1, backgroundColor: COLORS.borderLight, marginVertical: SPACING.lg },
  totalLabel: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  totalValue: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.primary },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, paddingVertical: SPACING.lg, borderRadius: RADIUS.lg, gap: SPACING.sm, marginTop: SPACING.lg, ...SHADOWS.medium },
  checkoutText: { color: COLORS.textWhite, fontSize: FONT_SIZES.lg, fontWeight: '800' },
  // Promo Styles
  promoSection: {
    marginTop: SPACING.xl,
    paddingTop: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  promoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  promoInputContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: 4,
  },
  promoInputError: {
    borderColor: COLORS.error,
  },
  promoInput: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnDisabled: {
    backgroundColor: COLORS.textLight,
  },
  applyBtnText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 14,
  },
  promoErrorText: {
    color: COLORS.error,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  promoSuccessWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
    paddingHorizontal: 4,
  },
  promoSuccessText: {
    color: COLORS.success,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default CartScreen;
