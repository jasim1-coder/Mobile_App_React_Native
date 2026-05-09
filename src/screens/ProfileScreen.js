import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, FlatList, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { clearWishlist } from '../store/wishlistSlice';
import { logout } from '../store/authSlice';
import { showToast } from '../store/uiSlice';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const MENU_ITEMS = [
  { icon: 'bag-outline', label: 'My Orders', color: COLORS.primary },
  { icon: 'location-outline', label: 'Shipping Address', color: COLORS.success },
  { icon: 'card-outline', label: 'Payment Methods', color: COLORS.warning },
  { icon: 'notifications-outline', label: 'Notifications', color: COLORS.secondary },
  { icon: 'help-circle-outline', label: 'Help & Support', color: COLORS.primaryLight },
  { icon: 'information-circle-outline', label: 'About', color: COLORS.textSecondary },
];

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const handleMenuItem = (label) => {
    if (label === 'Shipping Address') {
      if (!isLoggedIn) {
        dispatch(showToast({ message: 'Please login to manage your addresses', type: 'info' }));
        navigation.navigate('Login');
        return;
      }
      navigation.navigate('AddressList');
    } else if (label === 'My Orders') {
      if (!isLoggedIn) {
        dispatch(showToast({ message: 'Please login to view your orders', type: 'info' }));
        navigation.navigate('Login');
        return;
      }
      navigation.navigate('Orders');
    } else if (label === 'Help & Support') {
      navigation.navigate('Support');
    } else if (label === 'About') {
      navigation.navigate('About');
    } else {
      Alert.alert(label, 'This feature is coming soon!');
    }
  };

  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      {/* Profile Header or Guest Prompt */}
      <View style={{ marginTop: SPACING.lg }}>
        {!isLoggedIn ? (
          <View style={styles.guestCard}>
            <View style={styles.guestIcon}>
              <Ionicons name="gift-outline" size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.guestTitle}>Unlock Premium Features</Text>
            <Text style={styles.guestSubtitle}>Sign in to track orders, save your wishlist, and get exclusive electronics deals.</Text>
            <View style={styles.authBtnRow}>
              <TouchableOpacity 
                style={styles.guestLoginBtn} 
                onPress={() => navigation.navigate('Login')}
              >
                <Text style={styles.guestLoginText}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.guestRegisterBtn} 
                onPress={() => navigation.navigate('Register')}
              >
                <Text style={styles.guestRegisterText}>Register</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View>
            <View style={styles.profileHeader}>
              <View style={styles.avatarWrap}>
                <Ionicons name="person" size={40} color={COLORS.primary} />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{user?.name || 'User'}</Text>
                <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
              </View>
              <TouchableOpacity style={styles.editBtn}>
                <Ionicons name="create-outline" size={20} color={COLORS.primary} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.logoutBtn} 
              onPress={() => {
                console.log('Logout button pressed');
                dispatch(logout());
                dispatch(showToast({ message: 'Logged out successfully. See you soon!', type: 'info' }));
              }} 
              activeOpacity={0.8}
            >
              <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Menu Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} onPress={() => handleMenuItem(item.label)} activeOpacity={0.7}>
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  profileHeader: { flexDirection: 'row', alignItems: 'center', padding: SPACING.xxl, backgroundColor: COLORS.surface, margin: SPACING.lg, borderRadius: RADIUS.lg, ...SHADOWS.medium },
  avatarWrap: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#E0F2F1', justifyContent: 'center', alignItems: 'center' },
  profileInfo: { flex: 1, marginLeft: SPACING.lg },
  profileName: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  profileEmail: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  editBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#E0F2F1', justifyContent: 'center', alignItems: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginHorizontal: SPACING.lg, backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: SPACING.lg, ...SHADOWS.small },
  statItem: { alignItems: 'center', gap: 4 },
  statValue: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  statLabel: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
  section: { marginTop: SPACING.xxl, paddingHorizontal: SPACING.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
  sectionTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  clearText: { fontSize: FONT_SIZES.md, fontWeight: '600', color: COLORS.error },
  wishlistGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  menuCard: { backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, overflow: 'hidden', ...SHADOWS.small },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: SPACING.lg, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  menuIcon: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.md },
  menuLabel: { flex: 1, fontSize: FONT_SIZES.md, fontWeight: '600', color: COLORS.textPrimary },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: SPACING.lg, marginTop: SPACING.xxl, padding: SPACING.lg, borderRadius: RADIUS.lg, backgroundColor: '#FEE2E2', gap: SPACING.sm },
  logoutText: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.error },
  
  // Guest Mode Styles
  guestCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.xxl,
    marginHorizontal: SPACING.lg,
    borderRadius: RADIUS.xxl,
    alignItems: 'center',
    ...SHADOWS.medium,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  guestIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF5F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  guestTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginBottom: 10,
    textAlign: 'center',
  },
  guestSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.xxl,
  },
  authBtnRow: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  guestLoginBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    height: 54,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  guestLoginText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 16,
  },
  guestRegisterBtn: {
    flex: 1,
    backgroundColor: 'white',
    height: 54,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  guestRegisterText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 16,
  },
});

export default ProfileScreen;
