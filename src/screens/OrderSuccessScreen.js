import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');

const OrderSuccessScreen = ({ navigation }) => {
  const scaleAnim = new Animated.Value(0);
  const opacityAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Animated.View style={[
          styles.iconContainer,
          { transform: [{ scale: scaleAnim }], opacity: opacityAnim }
        ]}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={60} color={COLORS.textWhite} />
          </View>
          <View style={styles.pulse1} />
          <View style={styles.pulse2} />
        </Animated.View>

        <Animated.Text style={[styles.title, { opacity: opacityAnim }]}>
          Order Placed Successfully!
        </Animated.Text>
        
        <Animated.Text style={[styles.subtitle, { opacity: opacityAnim }]}>
          Thank you for choosing FirstStop. Your order has been received and is being processed by our team in Qatar.
        </Animated.Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoText}>Estimated delivery: 2-4 hours</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="receipt-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoText}>Order ID: #FS-{Math.floor(100000 + Math.random() * 900000)}</Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('ProfileTab', { screen: 'Orders' })}
          >
            <Text style={styles.primaryBtnText}>Track Order</Text>
            <Ionicons name="location-outline" size={20} color={COLORS.textWhite} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryBtn}
            onPress={() => navigation.navigate('HomeTab')}
          >
            <Text style={styles.secondaryBtnText}>Back to Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    padding: SPACING.xxl,
  },
  iconContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    ...SHADOWS.medium,
  },
  pulse1: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.success,
    opacity: 0.2,
    zIndex: 1,
  },
  pulse2: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.success,
    opacity: 0.1,
    zIndex: 0,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  infoCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    padding: SPACING.xl,
    borderRadius: RADIUS.xl,
    marginBottom: 40,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...SHADOWS.medium,
  },
  primaryBtnText: {
    color: COLORS.textWhite,
    fontSize: 18,
    fontWeight: '800',
  },
  secondaryBtn: {
    height: 60,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#EEE',
  },
  secondaryBtnText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default OrderSuccessScreen;
