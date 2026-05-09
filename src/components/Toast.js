import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { hideToast } from '../store/uiSlice';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

const { width } = Dimensions.get('window');

const Toast = () => {
  const dispatch = useDispatch();
  const { visible, message, type } = useSelector((state) => state.ui.toast);
  const opacity = React.useRef(new Animated.Value(0)).current;
  const translateY = React.useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 50,
          useNativeDriver: true,
          bounciness: 10,
        }),
      ]).start();

      const timer = setTimeout(() => {
        handleHide();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleHide = () => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      dispatch(hideToast());
    });
  };

  if (!visible) return null;

  const getIcon = () => {
    switch (type) {
      case 'success': return 'checkmark-circle';
      case 'error': return 'alert-circle';
      case 'info': return 'information-circle';
      default: return 'notifications';
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success': return COLORS.success;
      case 'error': return COLORS.error;
      case 'info': return COLORS.primary;
      default: return COLORS.primary;
    }
  };

  return (
    <Animated.View style={[
      styles.container, 
      { opacity, transform: [{ translateY }], backgroundColor: getBgColor() }
    ]}>
      <Ionicons name={getIcon()} size={24} color="white" />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    zIndex: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: RADIUS.lg,
    ...SHADOWS.medium,
    gap: 12,
  },
  text: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
});

export default Toast;
