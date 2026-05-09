import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const FAQ_DATA = [
  {
    id: 1,
    question: 'How long does delivery take?',
    answer: 'Orders within Doha are usually delivered within 2-4 hours. Other areas in Qatar take 6-24 hours depending on the location.',
  },
  {
    id: 2,
    question: 'What is your return policy?',
    answer: 'We offer a 14-day return policy for unused items in their original packaging. Electronic items must have the seal intact.',
  },
  {
    id: 3,
    question: 'Do you offer warranty on products?',
    answer: 'Yes, all electronic items come with a 1-year official Qatar warranty unless stated otherwise.',
  },
  {
    id: 4,
    question: 'How can I track my order?',
    answer: 'You can track your order status in the "My Orders" section of your profile.',
  },
];

const SupportScreen = ({ navigation }) => {
  const [expandedId, setExpandedId] = useState(null);

  const handleContact = (type) => {
    let url = '';
    switch (type) {
      case 'whatsapp':
        url = 'whatsapp://send?phone=+97455551234&text=Hello FirstStop Support!';
        break;
      case 'email':
        url = 'mailto:support@firststop.qa';
        break;
      case 'call':
        url = 'tel:+97444445678';
        break;
    }
    Linking.openURL(url).catch(() => {
      alert('Could not open the app. Please check if it is installed.');
    });
  };

  const toggleFAQ = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Contact Cards */}
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <View style={styles.contactGrid}>
          <TouchableOpacity 
            style={[styles.contactCard, { backgroundColor: '#E8F5E9' }]}
            onPress={() => handleContact('whatsapp')}
          >
            <View style={[styles.iconWrap, { backgroundColor: '#4CAF50' }]}>
              <Ionicons name="logo-whatsapp" size={24} color="white" />
            </View>
            <Text style={styles.contactLabel}>WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.contactCard, { backgroundColor: '#E3F2FD' }]}
            onPress={() => handleContact('call')}
          >
            <View style={[styles.iconWrap, { backgroundColor: '#2196F3' }]}>
              <Ionicons name="call" size={24} color="white" />
            </View>
            <Text style={styles.contactLabel}>Call Support</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.contactCard, { backgroundColor: '#FFF3E0' }]}
            onPress={() => handleContact('email')}
          >
            <View style={[styles.iconWrap, { backgroundColor: '#FF9800' }]}>
              <Ionicons name="mail" size={24} color="white" />
            </View>
            <Text style={styles.contactLabel}>Email Us</Text>
          </TouchableOpacity>
        </View>

        {/* FAQs */}
        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>Frequently Asked Questions</Text>
        <View style={styles.faqList}>
          {FAQ_DATA.map((faq) => (
            <TouchableOpacity 
              key={faq.id} 
              style={styles.faqItem}
              activeOpacity={0.7}
              onPress={() => toggleFAQ(faq.id)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons 
                  name={expandedId === faq.id ? 'chevron-up' : 'chevron-down'} 
                  size={20} 
                  color={COLORS.textSecondary} 
                />
              </View>
              {expandedId === faq.id && (
                <View style={styles.faqAnswerWrap}>
                  <Text style={styles.faqAnswer}>{faq.answer}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Available 24/7 for our valued customers in Qatar</Text>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  contactGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactCard: {
    width: '31%',
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  contactLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  faqList: {
    gap: SPACING.md,
  },
  faqItem: {
    backgroundColor: COLORS.textWhite,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.small,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    paddingRight: SPACING.md,
  },
  faqAnswerWrap: {
    padding: SPACING.lg,
    paddingTop: 0,
    backgroundColor: '#FAFAFA',
  },
  faqAnswer: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});

export default SupportScreen;
