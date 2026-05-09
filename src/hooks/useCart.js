import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart,
  validatePromoCode,
  removePromoCode,
} from '../store/cartSlice';

/**
 * Custom hook that wraps cart Redux state and dispatch actions.
 */
const useCart = () => {
  const dispatch = useDispatch();
  const { 
    items, 
    totalAmount, 
    totalItems, 
    promoCode, 
    discountAmount,
    promoStatus,
    promoError,
  } = useSelector(
    (state) => state.cart
  );

  const addItem = useCallback(
    (product, quantity = 1) => {
      dispatch(addToCart({ product, quantity }));
    },
    [dispatch]
  );

  const removeItem = useCallback(
    (productId) => {
      dispatch(removeFromCart(productId));
    },
    [dispatch]
  );

  const increase = useCallback(
    (productId) => {
      dispatch(incrementQty(productId));
    },
    [dispatch]
  );

  const decrease = useCallback(
    (productId) => {
      dispatch(decrementQty(productId));
    },
    [dispatch]
  );

  const clear = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  const isInCart = useCallback(
    (productId) => {
      return items.some((item) => item.product.id === productId);
    },
    [items]
  );

  const applyPromo = useCallback(
    (code) => {
      dispatch(validatePromoCode(code));
    },
    [dispatch]
  );

  const removePromo = useCallback(() => {
    dispatch(removePromoCode());
  }, [dispatch]);

  return {
    items,
    totalAmount,
    totalItems,
    promoCode,
    discountAmount,
    promoStatus,
    promoError,
    addItem,
    removeItem,
    increase,
    decrease,
    clear,
    isInCart,
    applyPromo,
    removePromo,
  };
};

export default useCart;
