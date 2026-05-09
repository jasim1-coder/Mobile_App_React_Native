import { useSelector, useDispatch } from 'react-redux';
import { useCallback, useEffect } from 'react';
import {
  getProducts,
  getCategories,
  getProductById,
  setSelectedCategory,
  setSearchQuery,
  setFilters,
  setSortBy,
  clearFilters,
  clearSelectedProduct,
} from '../store/productsSlice';

/**
 * Custom hook that wraps products Redux state and dispatch actions.
 */
const useProducts = () => {
  const dispatch = useDispatch();
  const {
    items,
    filteredItems,
    categories,
    selectedProduct,
    status,
    detailStatus,
    error,
    selectedCategory,
    searchQuery,
    filters,
    sortBy,
  } = useSelector((state) => state.products);

  const loadProducts = useCallback(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const loadCategories = useCallback(() => {
    dispatch(getCategories());
  }, [dispatch]);

  const loadProductById = useCallback(
    (id) => {
      dispatch(getProductById(id));
    },
    [dispatch]
  );

  const selectCategory = useCallback(
    (category) => {
      dispatch(setSelectedCategory(category));
    },
    [dispatch]
  );

  const updateSearchQuery = useCallback(
    (query) => {
      dispatch(setSearchQuery(query));
    },
    [dispatch]
  );

  const updateFilters = useCallback(
    (newFilters) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch]
  );

  const updateSortBy = useCallback(
    (sort) => {
      dispatch(setSortBy(sort));
    },
    [dispatch]
  );

  const resetFilters = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  const clearProduct = useCallback(() => {
    dispatch(clearSelectedProduct());
  }, [dispatch]);

  return {
    products: items,
    filteredProducts: filteredItems,
    categories,
    selectedProduct,
    status,
    detailStatus,
    error,
    selectedCategory,
    searchQuery,
    filters,
    sortBy,
    loadProducts,
    loadCategories,
    loadProductById,
    selectCategory,
    updateSearchQuery,
    updateFilters,
    updateSortBy,
    resetFilters,
    clearProduct,
  };
};

export default useProducts;
