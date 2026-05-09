import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  StatusBar,
  Dimensions,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { setDefaultAddress } from '../store/addressSlice';
import useProducts from '../hooks/useProducts';
import useCart from '../hooks/useCart';
import SearchBar from '../components/SearchBar';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import SkeletonLoader, { CategorySkeleton, ProductSkeleton, BannerSkeleton } from '../components/SkeletonLoader';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import FlashSale from '../components/FlashSale';
import PromoSection from '../components/PromoSection';
import { BANNERS_DATA } from '../data/products';
import { Platform } from 'react-native';
import { formatCurrency } from '../utils/helpers';
const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const {
    products,
    categories,
    status,
    error,
    loadProducts,
    loadCategories,
  } = useProducts();

  const { totalItems } = useCart();

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const [refreshing, setRefreshing] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentBannerIndex, setCurrentBannerIndex] = React.useState(0);

  // Auto-rotate banner every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % BANNERS_DATA.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentBanner = BANNERS_DATA[currentBannerIndex];

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadProducts();
    loadCategories();
    setTimeout(() => setRefreshing(false), 1000);
  }, [loadProducts, loadCategories]);

  const featuredProducts = products
    .slice()
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 6);

  const newArrivals = products.slice().reverse().slice(0, 6);

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetail', { productId: product.id });
  };

  const handleCategoryPress = (category) => {
    navigation.navigate('ShopTab', {
      screen: 'ProductList',
      params: { category },
    });
  };

  const dispatch = useDispatch();
  const { addresses } = useSelector((state) => state.address);
  const [isLocationModalVisible, setIsLocationModalVisible] = React.useState(false);
  
  const defaultAddress = addresses.find(a => a.isDefault) || addresses[0];

  const handleLocationPress = () => {
    setIsLocationModalVisible(true);
  };

  const handleSelectAddress = (id) => {
    dispatch(setDefaultAddress(id));
    setIsLocationModalVisible(false);
  };

  const handleAddNewAddress = () => {
    setIsLocationModalVisible(false);
    navigation.navigate('ProfileTab', { screen: 'AddAddress' });
  };

  if (status === 'loading' && products.length === 0) {
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <View style={[styles.headerTop, { marginBottom: 15 }]}>
            <SkeletonLoader width={120} height={40} borderRadius={RADIUS.md} />
            <SkeletonLoader width={80} height={40} borderRadius={RADIUS.md} />
          </View>
          <SkeletonLoader height={50} borderRadius={RADIUS.pill} />
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <BannerSkeleton />
          <View style={{ padding: SPACING.lg }}>
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
              <CategorySkeleton />
              <CategorySkeleton />
              <CategorySkeleton />
              <CategorySkeleton />
            </View>
            <SkeletonLoader width={150} height={20} style={{ marginBottom: 20 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <ProductSkeleton />
              <ProductSkeleton />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <ProductSkeleton />
              <ProductSkeleton />
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (status === 'failed' && products.length === 0) {
    return <ErrorMessage message={error} onRetry={loadProducts} />;
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* ── Search Bar ─────────────────────────────────── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity 
            style={styles.locationBtn} 
            activeOpacity={0.7}
            onPress={handleLocationPress}
          >
            <View style={styles.locationIconWrap}>
              <Ionicons name="location-sharp" size={18} color={COLORS.primary} />
            </View>
            <View style={{ maxWidth: 100 }}>
              <Text style={styles.locationLabel} numberOfLines={1}>
                {defaultAddress ? defaultAddress.name : 'Add Address'}
              </Text>
              <Text style={styles.locationCity} numberOfLines={1}>
                {defaultAddress ? defaultAddress.area : 'Select Area'}
              </Text>
            </View>
          </TouchableOpacity>
          
          <View style={styles.brandContainer}>
            <Text style={styles.brandName}>FirstStop</Text>
          </View>

          <TouchableOpacity 
            style={styles.headerIconBtn}
            onPress={() => navigation.navigate('CartTab')}
          >
            <Ionicons name="cart-outline" size={28} color={COLORS.primary} />
            {totalItems > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{totalItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search iPhone, Samsung..."
        />
      </View>

      {/* ── Location Selector Modal ────────────────────── */}
      <Modal
        visible={isLocationModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsLocationModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Delivery Location</Text>
              <TouchableOpacity onPress={() => setIsLocationModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.addressList}>
              {addresses.map((addr) => (
                <TouchableOpacity
                  key={addr.id}
                  style={[
                    styles.addressItem,
                    addr.id === defaultAddress?.id && styles.addressItemActive
                  ]}
                  onPress={() => handleSelectAddress(addr.id)}
                >
                  <View style={styles.addressIconWrap}>
                    <Ionicons 
                      name={addr.label === 'Home' ? 'home-outline' : addr.label === 'Office' ? 'briefcase-outline' : 'location-outline'} 
                      size={20} 
                      color={addr.id === defaultAddress?.id ? COLORS.primary : COLORS.textSecondary} 
                    />
                  </View>
                  <View style={styles.addressInfo}>
                    <Text style={[styles.addressLabel, addr.id === defaultAddress?.id && styles.addressLabelActive]}>
                      {addr.label}
                    </Text>
                    <Text style={styles.addressDetail} numberOfLines={1}>
                      {addr.building}, {addr.street}, {addr.city}
                    </Text>
                  </View>
                  {addr.id === defaultAddress?.id && (
                    <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
              ))}

              <TouchableOpacity 
                style={styles.addNewBtn}
                onPress={handleAddNewAddress}
              >
                <Ionicons name="add-circle-outline" size={24} color={COLORS.primary} />
                <Text style={styles.addNewText}>Add New Address</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* ── Hero Banner (Carousel) ─────────────────────────── */}
        <View style={styles.bannerWrapper}>
          <TouchableOpacity 
            activeOpacity={0.9} 
            onPress={() => navigation.navigate('ShopTab')}
            style={styles.bannerContainer}
          >
            <Image 
              source={{ uri: currentBanner.image }} 
              style={styles.bannerImage} 
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.bannerOverlay}
            >
              <View style={styles.bannerBadge}>
                <Text style={styles.bannerBadgeText}>{currentBanner.badge}</Text>
              </View>
              <Text style={styles.bannerTitle}>{currentBanner.title}</Text>
              <Text style={styles.bannerSubtitle}>{currentBanner.subtitle}</Text>
              
              {/* Pagination Dots */}
              <View style={styles.pagination}>
                {BANNERS_DATA.map((_, i) => (
                  <View 
                    key={i} 
                    style={[
                      styles.dot, 
                      i === currentBannerIndex && styles.activeDot
                    ]} 
                  />
                ))}
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* ── Categories ──────────────────────────────────── */}
        <View style={styles.section}>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.name || item}
            renderItem={({ item }) => (
              <CategoryCard
                category={item}
                isSelected={false}
                onPress={() => handleCategoryPress(item.name || item)}
              />
            )}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* ── Exclusive Offer Section ────────────────────── */}
        <View style={styles.exclusiveHeader}>
          <Text style={styles.exclusiveTitle}>Exclusive Offers</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ShopTab')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* ── Secondary Promo Row (New Side-by-Side Cards) ────── */}
        <PromoSection 
          navigation={navigation} 
          leftImage="https://mir-s3-cdn-cf.behance.net/projects/404/14cdbd242015543.Y3JvcCwxMDgwLDg0NCwwLDE3OQ.png"
          rightImage="https://sm.mashable.com/mashable_in/seo/default/z3wq-2025-09-17t105305737_nqba.jpg"
        />

        {/* ── Featured Products ────────────────────────────── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: COLORS.primary }]}>Top Picks</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ShopTab')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={featuredProducts}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                horizontal
                onPress={() => handleProductPress(item)}
              />
            )}
            contentContainerStyle={styles.horizontalProductsList}
          />
        </View>
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // ── Header ──
  header: {
    paddingTop: 50,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  headerIconBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.error,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: COLORS.background,
  },
  cartBadgeText: {
    color: COLORS.textWhite,
    fontSize: 9,
    fontWeight: '800',
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceElevated,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  locationLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  locationCity: {
    fontSize: 12,
    color: COLORS.textPrimary,
    fontWeight: '800',
  },
  brandContainer: {
    flex: 1,
    alignItems: 'center',
  },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  // ── Hero ──
  heroWrapper: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  bannerWrapper: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
  },
  bannerContainer: {
    height: 200,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    ...SHADOWS.medium,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: SPACING.xl,
    justifyContent: 'flex-end',
  },
  bannerBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  bannerBadgeText: {
    color: COLORS.textWhite,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  bannerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textWhite,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  pagination: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  activeDot: {
    width: 16,
    backgroundColor: COLORS.textWhite,
  },
  // ── Sections ──
  section: {
    marginTop: SPACING.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  seeAll: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  categoriesList: {
    paddingHorizontal: SPACING.lg,
  },
  horizontalProductsList: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  bottomSpacer: {
    height: 60,
  },
  exclusiveHeader: {
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  exclusiveTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  footer: {
    marginTop: SPACING.xxl,
    paddingVertical: 40,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  footerBrand: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  footerTagline: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },
  // ── Trending Section ──
  trendingSection: {
    marginTop: SPACING.xxl,
    marginHorizontal: SPACING.lg,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  trendingGradient: {
    padding: SPACING.xl,
  },
  trendingTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  trendingSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  trendingScroll: {
    flexDirection: 'row',
  },
  trendingCard: {
    backgroundColor: 'white',
    width: 120,
    padding: 10,
    borderRadius: RADIUS.lg,
    marginRight: 12,
    ...SHADOWS.small,
  },
  trendingImage: {
    width: '100%',
    height: 80,
    marginBottom: 8,
  },
  trendingName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  trendingPrice: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 2,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
    padding: SPACING.xl,
    paddingBottom: 40,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  modalTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  addressList: {
    gap: SPACING.md,
  },
  addressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  addressItemActive: {
    backgroundColor: '#FFF5F7',
    borderColor: COLORS.primary,
  },
  addressIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  addressInfo: {
    flex: 1,
  },
  addressLabel: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  addressLabelActive: {
    color: COLORS.primary,
  },
  addressDetail: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  addNewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
    marginTop: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
  },
  addNewText: {
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
});

export default HomeScreen;
