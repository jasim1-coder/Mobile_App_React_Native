import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { setDefaultAddress, deleteAddress } from '../store/addressSlice';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const AddressScreen = ({ navigation }) => {
  const addresses = useSelector(state => state.address.addresses);
  const dispatch = useDispatch();

  const renderAddressItem = ({ item }) => (
    <View style={[styles.addressCard, item.isDefault && styles.defaultCard]}>
      <View style={styles.addressHeader}>
        <View style={styles.labelRow}>
          <Ionicons 
            name={item.label === 'Home' ? 'home-outline' : 'briefcase-outline'} 
            size={20} 
            color={COLORS.primary} 
          />
          <Text style={styles.addressLabel}>{item.label}</Text>
          {item.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultBadgeText}>Default</Text>
            </View>
          )}
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('AddAddress', { address: item })}>
          <Ionicons name="create-outline" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.addressBody}>
        <Text style={styles.fullName}>{item.fullName}</Text>
        <Text style={styles.addressText}>{`${item.building}, ${item.street}`}</Text>
        <Text style={styles.addressText}>{`${item.city}, Qatar`}</Text>
        <Text style={styles.phoneText}>{item.phone}</Text>
      </View>

      <View style={styles.addressFooter}>
        {!item.isDefault && (
          <TouchableOpacity 
            style={styles.actionBtn} 
            onPress={() => dispatch(setDefaultAddress(item.id))}
          >
            <Text style={styles.actionBtnText}>Set as Default</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity 
          style={[styles.actionBtn, styles.deleteBtn]} 
          onPress={() => dispatch(deleteAddress(item.id))}
        >
          <Ionicons name="trash-outline" size={18} color={COLORS.error} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Addresses</Text>
        <TouchableOpacity 
          onPress={() => navigation.navigate('AddAddress')} 
          style={styles.addBtn}
        >
          <Ionicons name="add" size={28} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={addresses}
        keyExtractor={item => item.id}
        renderItem={renderAddressItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="location-outline" size={80} color={COLORS.border} />
            <Text style={styles.emptyTitle}>No Addresses Yet</Text>
            <Text style={styles.emptySubtitle}>Add your delivery address to enjoy faster checkout.</Text>
            <TouchableOpacity 
              style={styles.primaryAddBtn}
              onPress={() => navigation.navigate('AddAddress')}
            >
              <Text style={styles.primaryAddBtnText}>Add New Address</Text>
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
  addBtn: { padding: SPACING.xs },
  listContent: { padding: SPACING.lg },
  addressCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  defaultCard: { borderColor: COLORS.primary, borderWidth: 1.5 },
  addressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  addressLabel: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  defaultBadge: { backgroundColor: COLORS.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: RADIUS.sm },
  defaultBadgeText: { color: COLORS.textWhite, fontSize: 10, fontWeight: '800' },
  addressBody: { marginBottom: SPACING.lg },
  fullName: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  addressText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginBottom: 2 },
  phoneText: { fontSize: FONT_SIZES.sm, color: COLORS.textPrimary, fontWeight: '600', marginTop: 4 },
  addressFooter: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: SPACING.md, borderTopWidth: 1, borderTopColor: COLORS.borderLight, paddingTop: SPACING.md },
  actionBtn: { paddingVertical: 4, paddingHorizontal: 8 },
  actionBtnText: { color: COLORS.primary, fontSize: 12, fontWeight: '700' },
  deleteBtn: { marginLeft: SPACING.sm },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary, marginTop: SPACING.lg },
  emptySubtitle: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, textAlign: 'center', marginHorizontal: 40, marginTop: SPACING.sm },
  primaryAddBtn: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.xxl, paddingVertical: SPACING.md, borderRadius: RADIUS.lg, marginTop: SPACING.xl, ...SHADOWS.medium },
  primaryAddBtnText: { color: COLORS.textWhite, fontSize: FONT_SIZES.md, fontWeight: '800' },
});

export default AddressScreen;
