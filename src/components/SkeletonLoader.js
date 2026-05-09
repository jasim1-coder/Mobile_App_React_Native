import React, { useEffect } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../theme/colors';

const { width } = Dimensions.get('window');

const SkeletonLoader = ({ width: customWidth, height: customHeight, borderRadius: customRadius, style }) => {
  const animatedValue = new Animated.Value(0);

  useEffect(() => {
    const startAnimation = () => {
      animatedValue.setValue(0);
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: false, // backgroundColor doesn't support native driver well
      }).start(() => startAnimation());
    };

    startAnimation();
  }, []);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#F1F5F9', '#E2E8F0', '#F1F5F9'],
  });

  return (
    <Animated.View
      style={[
        {
          width: customWidth || '100%',
          height: customHeight || 20,
          borderRadius: customRadius || RADIUS.sm,
          backgroundColor,
        },
        style,
      ]}
    />
  );
};

export const ProductSkeleton = () => {
  const cardWidth = (width - SPACING.lg * 3) / 2;
  return (
    <View style={styles.productCard}>
      <SkeletonLoader height={150} borderRadius={RADIUS.lg} />
      <View style={{ marginTop: 12, gap: 8 }}>
        <SkeletonLoader width="80%" height={14} />
        <SkeletonLoader width="50%" height={14} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
          <SkeletonLoader width="40%" height={18} />
          <SkeletonLoader width={30} height={30} borderRadius={15} />
        </View>
      </View>
    </View>
  );
};

export const CategorySkeleton = () => {
  return (
    <View style={styles.categoryCard}>
      <SkeletonLoader width={60} height={60} borderRadius={30} />
      <SkeletonLoader width={50} height={10} style={{ marginTop: 8 }} />
    </View>
  );
};

export const BannerSkeleton = () => {
  return (
    <View style={styles.banner}>
      <SkeletonLoader height={180} borderRadius={RADIUS.xl} />
    </View>
  );
};

const styles = StyleSheet.create({
  productCard: {
    width: (width - SPACING.lg * 3) / 2,
    marginBottom: SPACING.lg,
  },
  categoryCard: {
    width: 80,
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  banner: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
  }
});

export default SkeletonLoader;
