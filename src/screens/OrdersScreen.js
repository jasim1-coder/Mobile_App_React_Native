import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import { formatCurrency } from '../utils/helpers';

const OrdersScreen = ({ navigation }) => {
  const orders = useSelector(state => state.order.orders);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return COLORS.success;
      case 'Processing': return COLORS.warning;
      case 'Cancelled': return COLORS.error;
      default: return COLORS.primary;
    }
  };

  const renderOrderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => navigation.navigate('OrderDetail', { order: item })}
      activeOpacity={0.7}
    >
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>{item.id}</Text>
          <Text style={styles.orderDate}>{new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}15` }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.itemPreview}>
        <View style={styles.imageStack}>
          {item.items.slice(0, 3).map((product, index) => (
            <Image 
              key={index} 
              source={{ uri: product.image }} 
              style={[styles.itemThumb, { marginLeft: index === 0 ? 0 : -20, zIndex: 10 - index }]} 
            />
          ))}
          {item.items.length > 3 && (
            <View style={[styles.moreBadge, { marginLeft: -20, zIndex: 0 }]}>
              <Text style={styles.moreText}>+{item.items.length - 3}</Text>
            </View>
          )}
        </View>
        <View style={styles.orderStats}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>{formatCurrency(item.totalAmount)}</Text>
        </View>
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.itemCount}>{item.items.length} {item.items.length === 1 ? 'item' : 'items'}</Text>
        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order History</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        renderItem={renderOrderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="bag-handle-outline" size={80} color={COLORS.border} />
            <Text style={styles.emptyTitle}>No Orders Yet</Text>
            <Text style={styles.emptySubtitle}>You haven't placed any orders yet. Start shopping to fill your history!</Text>
            <TouchableOpacity 
              style={styles.shopBtn}
              onPress={() => navigation.navigate('ShopTab')}
            >
              <Text style={styles.shopBtnText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  headerTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  backBtn: { padding: SPACING.xs },
  listContent: { padding: SPACING.lg },
  orderCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.md },
  orderId: { fontSize: 15, fontWeight: '800', color: COLORS.textPrimary },
  orderDate: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.pill, gap: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontWeight: '800' },
  itemPreview: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: SPACING.md },
  imageStack: { flexDirection: 'row', alignItems: 'center' },
  itemThumb: { width: 50, height: 50, borderRadius: RADIUS.md, backgroundColor: COLORS.white, borderWidth: 2, borderColor: COLORS.surface },
  moreBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.border, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.surface },
  moreText: { fontSize: 12, fontWeight: '800', color: COLORS.textPrimary },
  orderStats: { alignItems: 'flex-end' },
  totalLabel: { fontSize: 10, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 1 },
  totalAmount: { fontSize: 18, fontWeight: '900', color: COLORS.primary },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: COLORS.borderLight, paddingTop: SPACING.md, marginTop: SPACING.xs },
  itemCount: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '600' },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary, marginTop: SPACING.lg },
  emptySubtitle: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, textAlign: 'center', marginHorizontal: 40, marginTop: SPACING.sm },
  shopBtn: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.xxl, paddingVertical: SPACING.md, borderRadius: RADIUS.lg, marginTop: SPACING.xl, ...SHADOWS.medium },
  shopBtnText: { color: COLORS.textWhite, fontSize: FONT_SIZES.md, fontWeight: '800' },
});

export default OrdersScreen;
