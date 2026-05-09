import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');

const AboutScreen = ({ navigation }) => {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About FirstStop</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <Ionicons name="cart" size={60} color={COLORS.primary} />
          </View>
          <Text style={styles.appName}>FirstStop</Text>
          <Text style={styles.versionText}>Version 2.4.0 (Platinum Edition)</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Our Mission</Text>
          <Text style={styles.cardText}>
            FirstStop is Qatar's premier premium mobile shopping experience. We aim to bring the latest technology and accessories directly to your doorstep with unmatched speed and local warranty support.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Why Choose Us?</Text>
          <View style={styles.featureRow}>
            <Ionicons name="flash-outline" size={24} color={COLORS.primary} />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Express Delivery</Text>
              <Text style={styles.featureText}>Hyper-local delivery across Doha in hours, not days.</Text>
            </View>
          </View>
          <View style={styles.featureRow}>
            <Ionicons name="shield-checkmark-outline" size={24} color={COLORS.primary} />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Authentic Products</Text>
              <Text style={styles.featureText}>100% genuine products with official local warranties.</Text>
            </View>
          </View>
          <View style={styles.featureRow}>
            <Ionicons name="headset-outline" size={24} color={COLORS.primary} />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Qatari Support</Text>
              <Text style={styles.featureText}>Our support team understands your local needs perfectly.</Text>
            </View>
          </View>
        </View>

        <View style={styles.links}>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.linkText}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.linkText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.linkItem, { borderBottomWidth: 0 }]}>
            <Text style={styles.linkText}>Rate our App</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with ❤️ for Qatar</Text>
          <Text style={styles.copyright}>© 2026 FirstStop Qatar. All rights reserved.</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.textWhite,
    ...SHADOWS.small,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: COLORS.textWhite,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
    marginBottom: SPACING.md,
  },
  appName: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.primary,
  },
  versionText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  card: {
    backgroundColor: COLORS.textWhite,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    ...SHADOWS.small,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  featureInfo: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  featureText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  links: {
    backgroundColor: COLORS.textWhite,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    ...SHADOWS.small,
  },
  linkItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  linkText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  copyright: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 4,
  },
});

export default AboutScreen;
