import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency } from '../utils/helpers';

const OrderDetailScreen = ({ navigation, route }) => {
  const { order } = route.params;

  const StatusStep = ({ status, active, date }) => (
    <View style={styles.statusStep}>
      <View style={styles.statusLeft}>
        <View style={[styles.statusPoint, active && styles.statusPointActive]}>
          {active && <View style={styles.statusPointInner} />}
        </View>
        <View style={[styles.statusLine, active && styles.statusLineActive]} />
      </View>
      <View style={styles.statusRight}>
        <Text style={[styles.statusLabel, active && styles.statusLabelActive]}>{status}</Text>
        {date && <Text style={styles.statusDate}>{date}</Text>}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Order Info */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Order #{order.id}</Text>
            <Text style={styles.dateText}>{new Date(order.date).toLocaleDateString()}</Text>
          </View>
          
          <View style={styles.trackingContainer}>
            <StatusStep status="Order Placed" active={true} date={new Date(order.date).toLocaleTimeString()} />
            <StatusStep status="Processing" active={order.status !== 'Cancelled'} />
            <StatusStep status="Out for Delivery" active={order.status === 'Delivered'} />
            <StatusStep status="Delivered" active={order.status === 'Delivered'} />
          </View>
        </View>

        {/* Shipping Address */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Delivery Address</Text>
          <View style={styles.addressBox}>
            <Ionicons name="location-outline" size={20} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.fullName}>{order.shippingAddress.fullName}</Text>
              <Text style={styles.addressText}>{`${order.shippingAddress.building}, ${order.shippingAddress.street}`}</Text>
              <Text style={styles.addressText}>{`${order.shippingAddress.city}, Qatar`}</Text>
              <Text style={styles.phoneText}>{order.shippingAddress.phone}</Text>
            </View>
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Items ({order.items.length})</Text>
          {order.items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="contain" />
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.itemPrice}>{formatCurrency(item.price)} x {item.quantity}</Text>
              </View>
              <Text style={styles.itemTotal}>{formatCurrency(item.price * item.quantity)}</Text>
            </View>
          ))}
        </View>

        {/* Payment Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Payment Method</Text>
            <Text style={styles.summaryValue}>{order.paymentMethod}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{formatCurrency(order.totalAmount)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={[styles.summaryValue, { color: COLORS.success }]}>FREE</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatCurrency(order.totalAmount)}</Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.supportBtn}>
          <Ionicons name="chatbubble-ellipses-outline" size={20} color={COLORS.primary} />
          <Text style={styles.supportBtnText}>Need Help?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reorderBtn}>
          <Text style={styles.reorderBtnText}>Reorder</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  headerTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  backBtn: { padding: SPACING.xs },
  container: { flex: 1, padding: SPACING.lg },
  card: { backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: SPACING.lg, marginBottom: SPACING.lg, ...SHADOWS.small },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xl },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.md },
  dateText: { fontSize: 13, color: COLORS.textSecondary },
  trackingContainer: { paddingLeft: 10 },
  statusStep: { flexDirection: 'row', height: 60 },
  statusLeft: { alignItems: 'center', width: 20, marginRight: 15 },
  statusPoint: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.border, zIndex: 1 },
  statusPointActive: { backgroundColor: COLORS.primary },
  statusPointInner: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'white', marginTop: 3, marginLeft: 3 },
  statusLine: { flex: 1, width: 2, backgroundColor: COLORS.border, marginVertical: -2 },
  statusLineActive: { backgroundColor: COLORS.primary },
  statusRight: { flex: 1, marginTop: -4 },
  statusLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textLight },
  statusLabelActive: { color: COLORS.textPrimary, fontWeight: '700' },
  statusDate: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  addressBox: { flexDirection: 'row', gap: 12, backgroundColor: COLORS.white, padding: 12, borderRadius: RADIUS.md },
  fullName: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  addressText: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  phoneText: { fontSize: 13, color: COLORS.textPrimary, fontWeight: '600', marginTop: 4 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 12 },
  itemImage: { width: 60, height: 60, borderRadius: RADIUS.md, backgroundColor: COLORS.white },
  itemInfo: { flex: 1 },
  itemTitle: { fontSize: 13, color: COLORS.textPrimary, fontWeight: '600' },
  itemPrice: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  itemTotal: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontSize: 14, color: COLORS.textSecondary },
  summaryValue: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: COLORS.borderLight, marginVertical: 12 },
  totalLabel: { fontSize: 16, fontWeight: '800', color: COLORS.textPrimary },
  totalValue: { fontSize: 18, fontWeight: '900', color: COLORS.primary },
  footer: { flexDirection: 'row', padding: SPACING.lg, backgroundColor: COLORS.background, borderTopWidth: 1, borderTopColor: COLORS.borderLight, gap: 15 },
  supportBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 50, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.primary },
  supportBtnText: { color: COLORS.primary, fontWeight: '800' },
  reorderBtn: { flex: 1, height: 50, borderRadius: RADIUS.lg, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', ...SHADOWS.small },
  reorderBtnText: { color: COLORS.textWhite, fontWeight: '800' },
});

export default OrderDetailScreen;
