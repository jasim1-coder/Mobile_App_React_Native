import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Background with subtle Qatar identity */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        style={styles.background}
      >
        <View style={styles.overlay}>
          {/* Subtle Skyline/Pattern Placeholder */}
          <View style={styles.skylinePattern}>
             {/* You could add a SVG or Image of Doha skyline here */}
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Ionicons name="phone-portrait" size={60} color={COLORS.secondary} />
            <Text style={styles.logoText}>FirstStop</Text>
            <Text style={styles.tagline}>Qatar’s Trusted Mobile Store</Text>
          </View>
        </View>

        <View style={styles.middleSection}>
          <Text style={styles.welcomeTitle}>Premium Tech,{"\n"}Direct to You</Text>
          
          <View style={styles.valueProps}>
            <View style={styles.propItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="flash" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.propText}>Fast Delivery</Text>
            </View>
            <View style={styles.propItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="shield-checkmark" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.propText}>Original Products</Text>
            </View>
            <View style={styles.propItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="lock-closed" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.propText}>Secure Payment</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.getStartedBtn}
            onPress={() => navigation.replace('MainApp')}
            activeOpacity={0.8}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  skylinePattern: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: 200,
    opacity: 0.2,
    // Add background image pattern here if needed
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xxxl,
    paddingTop: 100,
    paddingBottom: 60,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.textWhite,
    marginTop: SPACING.md,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: FONT_SIZES.md,
    color: COLORS.secondary,
    fontWeight: '600',
    marginTop: SPACING.xs,
    letterSpacing: 1,
  },
  middleSection: {
    marginTop: -40,
  },
  welcomeTitle: {
    fontSize: FONT_SIZES.hero,
    fontWeight: '800',
    color: COLORS.textWhite,
    textAlign: 'center',
    marginBottom: SPACING.xxxl,
    lineHeight: 40,
  },
  valueProps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xl,
  },
  propItem: {
    alignItems: 'center',
    width: (width - SPACING.xxxl * 2) / 3,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  propText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.textWhite,
    textAlign: 'center',
  },
  bottomSection: {
    alignItems: 'center',
  },
  getStartedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.textWhite,
    paddingHorizontal: SPACING.xxxl,
    paddingVertical: SPACING.lg,
    borderRadius: RADIUS.full,
    gap: SPACING.md,
    ...SHADOWS.large,
  },
  getStartedText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.primary,
  },
});

export default WelcomeScreen;
