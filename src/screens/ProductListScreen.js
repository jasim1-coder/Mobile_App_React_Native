import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useProducts from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const ProductListScreen = ({ navigation, route }) => {
  const {
    products,
    filteredProducts,
    categories,
    status,
    error,
    selectedCategory,
    searchQuery,
    filters,
    sortBy,
    loadProducts,
    loadCategories,
    selectCategory,
    updateSearchQuery,
    updateFilters,
    updateSortBy,
    resetFilters,
  } = useProducts();

  const [refreshing, setRefreshing] = useState(false);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);

  // Get unique brands from products in the selected category
  const availableBrands = React.useMemo(() => {
    const relevantProducts = selectedCategory 
      ? products.filter(p => p.category === selectedCategory)
      : products;
    const brands = relevantProducts.map(p => p.brand);
    return [...new Set(brands)].filter(Boolean).sort();
  }, [products, selectedCategory]);

  // If navigated with a category param, select it
  useEffect(() => {
    if (route.params?.category) {
      selectCategory(route.params.category);
    }
  }, [route.params?.category]);

  useEffect(() => {
    if (products.length === 0) loadProducts();
    if (categories.length === 0) loadCategories();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadProducts();
    loadCategories();
    setTimeout(() => setRefreshing(false), 1000);
  }, [loadProducts, loadCategories]);

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetail', { productId: product.id });
  };

  const handleCategoryPress = (category) => {
    selectCategory(selectedCategory === category ? null : category);
  };

  const toggleBrand = (brand) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    updateFilters({ brands: newBrands });
  };

  const renderProduct = useCallback(
    ({ item }) => (
      <ProductCard
        product={item}
        onPress={() => handleProductPress(item)}
      />
    ),
    []
  );

  const SortOption = ({ label, value, icon }) => (
    <TouchableOpacity 
      style={[styles.modalOption, sortBy === value && styles.modalOptionActive]}
      onPress={() => { updateSortBy(value); setIsSortModalVisible(false); }}
    >
      <View style={styles.optionLeft}>
        <Ionicons name={icon} size={20} color={sortBy === value ? COLORS.primary : COLORS.textSecondary} />
        <Text style={[styles.optionText, sortBy === value && styles.optionTextActive]}>{label}</Text>
      </View>
      {sortBy === value && <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />}
    </TouchableOpacity>
  );

  if (status === 'loading' && products.length === 0) {
    return <LoadingSpinner message="Loading products..." />;
  }

  if (status === 'failed' && products.length === 0) {
    return <ErrorMessage message={error} onRetry={loadProducts} />;
  }

  return (
    <View style={styles.screen}>
      {/* Search Bar */}
      <View style={styles.searchSection}>
        <SearchBar
          value={searchQuery}
          onChangeText={updateSearchQuery}
          placeholder="Search smartphones, accessories..."
        />
      </View>

      {/* Category Filter */}
      <View style={styles.categorySection}>
        <FlatList
          data={['all', ...categories]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.name || item}
          renderItem={({ item }) =>
            item === 'all' ? (
              <TouchableOpacity
                style={[styles.allPill, !selectedCategory && styles.allPillActive]}
                onPress={() => selectCategory(null)}
                activeOpacity={0.8}
              >
                <Text style={[styles.allPillText, !selectedCategory && styles.allPillTextActive]}>All</Text>
              </TouchableOpacity>
            ) : (
              <CategoryCard
                category={item}
                isSelected={selectedCategory === item.name}
                onPress={() => handleCategoryPress(item.name)}
              />
            )
          }
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Results Count & Sort/Filter */}
      <View style={styles.resultBar}>
        <Text style={styles.resultText}>
          {(filteredProducts || []).length} product{(filteredProducts || []).length !== 1 ? 's' : ''} found
        </Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionBtn, sortBy !== 'newest' && styles.actionBtnActive]} 
            onPress={() => setIsSortModalVisible(true)}
          >
            <Text style={[styles.actionText, sortBy !== 'newest' && styles.actionTextActive]}>
              {sortBy === 'newest' ? 'Sort' : sortBy === 'priceLow' ? 'Price ↑' : sortBy === 'priceHigh' ? 'Price ↓' : 'Rating'}
            </Text>
            <Ionicons name="swap-vertical" size={14} color={sortBy !== 'newest' ? COLORS.textWhite : COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionBtn, (filters?.brands?.length > 0 || filters?.rating > 0 || (filters?.priceRange?.[0] > 0 || filters?.priceRange?.[1] < 10000)) && styles.actionBtnActive]} 
            onPress={() => setIsFilterModalVisible(true)}
          >
            <Text style={[styles.actionText, (filters?.brands?.length > 0 || filters?.rating > 0 || (filters?.priceRange?.[0] > 0 || filters?.priceRange?.[1] < 10000)) && styles.actionTextActive]}>Filter</Text>
            {(filters?.brands?.length > 0 || filters?.rating > 0) && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{(filters?.brands?.length || 0) + (filters?.rating > 0 ? 1 : 0)}</Text>
              </View>
            )}
            <Ionicons name="options-outline" size={14} color={(filters?.brands?.length > 0 || filters?.rating > 0 || (filters?.priceRange?.[0] > 0 || filters?.priceRange?.[1] < 10000)) ? COLORS.textWhite : COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="No products found"
          subtitle="Try adjusting your search or filters to find what you're looking for."
        />
      ) : (
        <FlatList
          data={filteredProducts || []}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderProduct}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

      {/* Sort Modal */}
      <Modal visible={isSortModalVisible} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setIsSortModalVisible(false)}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sort By</Text>
              <TouchableOpacity onPress={() => setIsSortModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalOptionsList}>
              <SortOption label="Newest Arrival" value="newest" icon="time-outline" />
              <SortOption label="Price: Low to High" value="priceLow" icon="trending-up-outline" />
              <SortOption label="Price: High to Low" value="priceHigh" icon="trending-down-outline" />
              <SortOption label="Customer Rating" value="rating" icon="star-outline" />
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Filter Modal */}
      <Modal visible={isFilterModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { height: '80%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Advanced Filters</Text>
              <TouchableOpacity onPress={() => resetFilters()}>
                <Text style={styles.resetBtn}>Reset</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Brands Section */}
              <Text style={styles.filterSectionTitle}>Brands</Text>
              <View style={styles.brandGrid}>
                {availableBrands.map(brand => (
                  <TouchableOpacity 
                    key={brand} 
                    style={[styles.brandPill, filters?.brands?.includes(brand) && styles.brandPillActive]}
                    onPress={() => toggleBrand(brand)}
                  >
                    <Text style={[styles.brandText, filters?.brands?.includes(brand) && styles.brandTextActive]}>{brand}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Rating Section */}
              <Text style={styles.filterSectionTitle}>Minimum Rating</Text>
              <View style={styles.ratingRow}>
                {[4, 3, 2, 1].map(r => (
                  <TouchableOpacity 
                    key={r} 
                    style={[styles.ratingBtn, filters?.rating === r && styles.ratingBtnActive]}
                    onPress={() => updateFilters({ rating: r })}
                  >
                    <Ionicons name="star" size={16} color={filters?.rating === r ? COLORS.textWhite : COLORS.star} />
                    <Text style={[styles.ratingBtnText, filters?.rating === r && styles.ratingBtnTextActive]}>{r}+ Stars</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Price Range (Simplified) */}
              <Text style={styles.filterSectionTitle}>Price Range (QAR)</Text>
              <View style={styles.priceGrid}>
                {[
                  { label: 'Under 2000', range: [0, 2000] },
                  { label: '2000 - 5000', range: [2000, 5000] },
                  { label: 'Above 5000', range: [5000, 100000] }
                ].map(p => (
                  <TouchableOpacity 
                    key={p.label} 
                    style={[
                      styles.priceBtn, 
                      filters?.priceRange?.[0] === p.range[0] && filters?.priceRange?.[1] === p.range[1] && styles.priceBtnActive
                    ]}
                    onPress={() => updateFilters({ priceRange: p.range })}
                  >
                    <Text style={[
                      styles.priceBtnText, 
                      filters?.priceRange?.[0] === p.range[0] && filters?.priceRange?.[1] === p.range[1] && styles.priceBtnTextActive
                    ]}>{p.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <TouchableOpacity style={styles.applyBtn} onPress={() => setIsFilterModalVisible(false)}>
              <Text style={styles.applyBtnText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchSection: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 50, // For StatusBar spacing
    paddingBottom: SPACING.sm,
  },
  categorySection: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  categoriesList: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  allPill: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    marginRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  allPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  allPillText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  allPillTextActive: {
    color: COLORS.textWhite,
  },
  resultBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  resultText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },
  actionBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterBadge: {
    backgroundColor: COLORS.secondary,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 2,
  },
  filterBadgeText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '900',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  actionTextActive: {
    color: COLORS.textWhite,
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
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  resetBtn: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  modalOptionsList: {
    gap: 8,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
  },
  modalOptionActive: {
    backgroundColor: '#FFF5F7',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  optionTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  filterSectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  brandPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  brandPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  brandText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  brandTextActive: {
    color: COLORS.textWhite,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 10,
  },
  ratingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ratingBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  ratingBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  ratingBtnTextActive: {
    color: COLORS.textWhite,
  },
  priceGrid: {
    gap: 8,
  },
  priceBtn: {
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  priceBtnActive: {
    backgroundColor: '#FFF5F7',
    borderColor: COLORS.primary,
  },
  priceBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  priceBtnTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    marginTop: SPACING.xl,
    ...SHADOWS.medium,
  },
  applyBtnText: {
    color: COLORS.textWhite,
    fontSize: 16,
    fontWeight: '800',
  },
  gridContainer: {
    paddingBottom: 40,
    flexGrow: 1,
  },
  gridRow: {
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
});

export default ProductListScreen;
