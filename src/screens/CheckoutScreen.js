import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { addOrder } from '../store/orderSlice';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import useCart from '../hooks/useCart';
import { formatCurrency } from '../utils/helpers';

const CheckoutScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { items, totalAmount, discountAmount, promoCode, clear } = useCart();
  const savedAddresses = useSelector(state => state.address.addresses);
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Default to the default saved address if available
  const defaultAddr = savedAddresses.find(a => a.isDefault) || savedAddresses[0];

  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddr?.id || 'new');
  const [address, setAddress] = useState({
    name: defaultAddr?.fullName || '',
    phone: defaultAddr?.phone || '',
    street: defaultAddr?.street || '',
    city: defaultAddr?.city || 'Doha',
    building: defaultAddr?.building || '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleAddressSelect = (addr) => {
    setSelectedAddressId(addr.id);
    setAddress({
      name: addr.fullName,
      phone: addr.phone,
      street: addr.street,
      city: addr.city,
      building: addr.building,
    });
  };

  const handlePlaceOrder = () => {
    if (!address.name || !address.phone || !address.street) {
      Alert.alert('Incomplete Information', 'Please fill in your delivery details.');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Save order to history
      dispatch(addOrder({
        items,
        totalAmount,
        discountAmount,
        promoCode: promoCode?.code || null,
        shippingAddress: {
          fullName: address.name,
          phone: address.phone,
          street: address.street,
          building: address.building,
          city: address.city
        },
        paymentMethod: paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'apple' ? 'Apple Pay' : 'Cash on Delivery'
      }));

      clear();
      setIsProcessing(false);
      navigation.navigate('OrderSuccess');
    }, 2000);
  };

  const StepIndicator = () => (
    <View style={styles.stepContainer}>
      <View style={[styles.stepItem, step >= 1 && styles.stepActive]}>
        <Text style={[styles.stepText, step >= 1 && styles.stepTextActive]}>1</Text>
      </View>
      <View style={[styles.stepDivider, step >= 2 && styles.stepDividerActive]} />
      <View style={[styles.stepItem, step >= 2 && styles.stepActive]}>
        <Text style={[styles.stepText, step >= 2 && styles.stepTextActive]}>2</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <StepIndicator />

        {step === 1 ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Shipping Address</Text>
              <TouchableOpacity onPress={() => navigation.navigate('AddressList')}>
                <Text style={styles.manageBtnText}>Manage</Text>
              </TouchableOpacity>
            </View>

            {savedAddresses.length > 0 && (
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false} 
                style={styles.addressScroll}
                contentContainerStyle={{ gap: 12 }}
              >
                {savedAddresses.map(addr => (
                  <TouchableOpacity
                    key={addr.id}
                    style={[
                      styles.addressMiniCard, 
                      selectedAddressId === addr.id && styles.addressMiniCardActive
                    ]}
                    onPress={() => handleAddressSelect(addr)}
                  >
                    <View style={styles.miniCardHeader}>
                      <Ionicons 
                        name={addr.label === 'Home' ? 'home' : 'briefcase'} 
                        size={14} 
                        color={selectedAddressId === addr.id ? COLORS.primary : COLORS.textSecondary} 
                      />
                      <Text style={[styles.miniCardLabel, selectedAddressId === addr.id && {color: COLORS.primary}]}>
                        {addr.label}
                      </Text>
                    </View>
                    <Text style={styles.miniCardName} numberOfLines={1}>{addr.fullName}</Text>
                    <Text style={styles.miniCardStreet} numberOfLines={1}>{addr.street}</Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity
                  style={[styles.addressMiniCard, selectedAddressId === 'new' && styles.addressMiniCardActive]}
                  onPress={() => {
                    setSelectedAddressId('new');
                    setAddress({ name: '', phone: '', street: '', city: 'Doha', building: '' });
                  }}
                >
                  <Ionicons name="add-circle-outline" size={20} color={selectedAddressId === 'new' ? COLORS.primary : COLORS.textSecondary} />
                  <Text style={[styles.miniCardLabel, selectedAddressId === 'new' && {color: COLORS.primary}]}>New</Text>
                </TouchableOpacity>
              </ScrollView>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput 
                style={styles.input} 
                placeholder="John Doe" 
                value={address.name}
                onChangeText={(t) => setAddress({...address, name: t})}
                editable={selectedAddressId === 'new'}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput 
                style={styles.input} 
                placeholder="+974 5555 0000" 
                keyboardType="phone-pad"
                value={address.phone}
                onChangeText={(t) => setAddress({...address, phone: t})}
                editable={selectedAddressId === 'new'}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Street / Area</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. Al Corniche Street" 
                value={address.street}
                onChangeText={(t) => setAddress({...address, street: t})}
                editable={selectedAddressId === 'new'}
              />
            </View>
            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>City</Text>
                <TextInput style={styles.input} value={address.city} editable={false} />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Building/Villa</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="e.g. 12" 
                  value={address.building}
                  onChangeText={(t) => setAddress({...address, building: t})}
                  editable={selectedAddressId === 'new'}
                />
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.primaryBtn} 
              onPress={() => setStep(2)}
            >
              <Text style={styles.primaryBtnText}>Continue to Payment</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.textWhite} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            
            <TouchableOpacity 
              style={[styles.paymentOption, paymentMethod === 'apple' && styles.paymentActive]}
              onPress={() => setPaymentMethod('apple')}
            >
              <Ionicons name="logo-apple" size={24} color={COLORS.textPrimary} />
              <Text style={styles.paymentName}>Apple Pay</Text>
              <View style={[styles.radio, paymentMethod === 'apple' && styles.radioActive]} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.paymentOption, paymentMethod === 'card' && styles.paymentActive]}
              onPress={() => setPaymentMethod('card')}
            >
              <Ionicons name="card-outline" size={24} color={COLORS.textPrimary} />
              <Text style={styles.paymentName}>Credit / Debit Card</Text>
              <View style={[styles.radio, paymentMethod === 'card' && styles.radioActive]} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.paymentOption, paymentMethod === 'cod' && styles.paymentActive]}
              onPress={() => setPaymentMethod('cod')}
            >
              <Ionicons name="cash-outline" size={24} color={COLORS.textPrimary} />
              <Text style={styles.paymentName}>Cash on Delivery</Text>
              <View style={[styles.radio, paymentMethod === 'cod' && styles.radioActive]} />
            </TouchableOpacity>

            <View style={styles.summaryBox}>
              <Text style={styles.summaryTitle}>Order Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>{formatCurrency(totalAmount + discountAmount)}</Text>
              </View>
              {discountAmount > 0 && (
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: COLORS.success }]}>Promo Discount</Text>
                  <Text style={[styles.summaryValue, { color: COLORS.success }]}>-{formatCurrency(discountAmount)}</Text>
                </View>
              )}
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery</Text>
                <Text style={[styles.summaryValue, { color: COLORS.success }]}>FREE</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatCurrency(totalAmount)}</Text>
              </View>
            </View>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.secondaryBtn} onPress={() => setStep(1)} disabled={isProcessing}>
                <Text style={styles.secondaryBtnText}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.primaryBtn, { flex: 2 }, isProcessing && { opacity: 0.8 }]} 
                onPress={handlePlaceOrder}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.primaryBtnText}>Place Order</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: SPACING.lg, paddingBottom: 40 },
  stepContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.xl, marginTop: 10 },
  stepItem: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#EEE', justifyContent: 'center', alignItems: 'center' },
  stepActive: { backgroundColor: COLORS.primary },
  stepText: { fontWeight: '700', color: COLORS.textSecondary },
  stepTextActive: { color: COLORS.textWhite },
  stepDivider: { width: 40, height: 2, backgroundColor: '#EEE', marginHorizontal: 10 },
  stepDividerActive: { backgroundColor: COLORS.primary },
  
  section: { marginTop: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
  sectionTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  manageBtnText: { color: COLORS.primary, fontSize: 13, fontWeight: '700' },
  addressScroll: { marginBottom: SPACING.xl },
  addressMiniCard: { 
    width: 140, 
    padding: 12, 
    borderRadius: RADIUS.md, 
    borderWidth: 1, 
    borderColor: '#EEE', 
    backgroundColor: COLORS.surface,
    justifyContent: 'center'
  },
  addressMiniCardActive: { borderColor: COLORS.primary, backgroundColor: '#FFF5F7' },
  miniCardHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  miniCardLabel: { fontSize: 10, fontWeight: '800', color: COLORS.textSecondary, textTransform: 'uppercase' },
  miniCardName: { fontSize: 12, fontWeight: '700', color: COLORS.textPrimary },
  miniCardStreet: { fontSize: 10, color: COLORS.textSecondary },
  inputGroup: { marginBottom: SPACING.lg },
  label: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, marginBottom: 8 },
  input: { backgroundColor: COLORS.surface, borderRadius: RADIUS.md, height: 50, paddingHorizontal: 15, fontSize: FONT_SIZES.md, color: COLORS.textPrimary, borderWidth: 1, borderColor: '#EEE' },
  row: { flexDirection: 'row' },
  
  primaryBtn: { backgroundColor: COLORS.primary, height: 56, borderRadius: RADIUS.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: SPACING.xl, ...SHADOWS.medium },
  primaryBtnText: { color: COLORS.textWhite, fontSize: 16, fontWeight: '800' },
  
  paymentOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, padding: 16, borderRadius: RADIUS.lg, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' },
  paymentActive: { borderColor: COLORS.primary, backgroundColor: '#FFF5F7' },
  paymentName: { flex: 1, marginLeft: 15, fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#DDD' },
  radioActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary, borderWidth: 5 },
  
  summaryBox: { backgroundColor: COLORS.surface, padding: 20, borderRadius: RADIUS.xl, marginTop: 25, borderWidth: 1, borderColor: '#EEE' },
  summaryTitle: { fontSize: 16, fontWeight: '800', marginBottom: 15 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { color: COLORS.textSecondary, fontWeight: '600' },
  summaryValue: { fontWeight: '700', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 15 },
  totalLabel: { fontSize: 18, fontWeight: '800' },
  totalValue: { fontSize: 20, fontWeight: '900', color: COLORS.primary },
  
  btnRow: { flexDirection: 'row', gap: 15 },
  secondaryBtn: { flex: 1, height: 56, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center', marginTop: SPACING.xl, borderWidth: 1, borderColor: COLORS.primary },
  secondaryBtnText: { color: COLORS.primary, fontWeight: '800' },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: 30 },
  modalContent: { backgroundColor: 'white', borderRadius: RADIUS.xxl, padding: 40, alignItems: 'center', width: '100%' },
  successIcon: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.success, justifyContent: 'center', alignItems: 'center', marginBottom: 25 },
  successTitle: { fontSize: 24, fontWeight: '900', color: COLORS.textPrimary, marginBottom: 10 },
  successSubtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22 },
});

export default CheckoutScreen;
