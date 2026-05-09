import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  ScrollView, SafeAreaView, KeyboardAvoidingView, Platform,
  Switch
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import { addAddress, updateAddress } from '../store/addressSlice';
import { COLORS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../theme/colors';

const AddAddressScreen = ({ navigation, route }) => {
  const existingAddress = route.params?.address;
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    label: 'Home',
    fullName: '',
    phone: '',
    street: '',
    building: '',
    city: 'Doha',
    isDefault: false,
  });

  useEffect(() => {
    if (existingAddress) {
      setForm(existingAddress);
    }
  }, [existingAddress]);

  const handleSave = () => {
    if (!form.fullName || !form.phone || !form.street || !form.building) {
      alert('Please fill in all required fields');
      return;
    }

    if (existingAddress) {
      dispatch(updateAddress(form));
    } else {
      dispatch(addAddress(form));
    }
    navigation.goBack();
  };

  const InputField = ({ label, value, onChangeText, placeholder, keyboardType = 'default', required = true }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>
        {label} {required && <Text style={{color: COLORS.error}}>*</Text>}
      </Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="close" size={28} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{existingAddress ? 'Edit Address' : 'New Address'}</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Address Label</Text>
          <View style={styles.labelRow}>
            {['Home', 'Office', 'Other'].map((l) => (
              <TouchableOpacity
                key={l}
                style={[styles.labelBtn, form.label === l && styles.labelBtnActive]}
                onPress={() => setForm({ ...form, label: l })}
              >
                <Ionicons 
                  name={l === 'Home' ? 'home-outline' : l === 'Office' ? 'briefcase-outline' : 'location-outline'} 
                  size={18} 
                  color={form.label === l ? COLORS.textWhite : COLORS.textSecondary} 
                />
                <Text style={[styles.labelText, form.label === l && styles.labelTextActive]}>{l}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Contact Details</Text>
          <InputField
            label="Full Name"
            value={form.fullName}
            onChangeText={(text) => setForm({ ...form, fullName: text })}
            placeholder="e.g. Jasim Ahmed"
          />
          <InputField
            label="Phone Number"
            value={form.phone}
            onChangeText={(text) => setForm({ ...form, phone: text })}
            placeholder="+974 5555 0000"
            keyboardType="phone-pad"
          />

          <Text style={styles.sectionTitle}>Address Details</Text>
          <InputField
            label="Building / Villa No."
            value={form.building}
            onChangeText={(text) => setForm({ ...form, building: text })}
            placeholder="e.g. Tower 4, Flat 12"
          />
          <InputField
            label="Street Name"
            value={form.street}
            onChangeText={(text) => setForm({ ...form, street: text })}
            placeholder="e.g. Al Corniche St"
          />
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>City</Text>
            <View style={styles.cityPicker}>
              <Text style={styles.cityText}>{form.city}, Qatar</Text>
              <Ionicons name="chevron-down" size={18} color={COLORS.textSecondary} />
            </View>
          </View>

          <View style={styles.defaultRow}>
            <View>
              <Text style={styles.defaultTitle}>Set as default address</Text>
              <Text style={styles.defaultSubtitle}>Use this address for all future orders</Text>
            </View>
            <Switch
              value={form.isDefault}
              onValueChange={(val) => setForm({ ...form, isDefault: val })}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={Platform.OS === 'android' ? COLORS.textWhite : ''}
            />
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>{existingAddress ? 'Update Address' : 'Save Address'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  headerTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.textPrimary },
  backBtn: { padding: SPACING.xs },
  formContainer: { flex: 1, padding: SPACING.lg },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.textSecondary, textTransform: 'uppercase', marginBottom: SPACING.md, marginTop: SPACING.lg },
  labelRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.md },
  labelBtn: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 6, 
    paddingVertical: 12, 
    borderRadius: RADIUS.md, 
    borderWidth: 1, 
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface 
  },
  labelBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  labelText: { fontSize: 14, fontWeight: '700', color: COLORS.textSecondary },
  labelTextActive: { color: COLORS.textWhite },
  inputGroup: { marginBottom: SPACING.lg },
  inputLabel: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
  input: { 
    backgroundColor: COLORS.surface, 
    paddingHorizontal: 16, 
    paddingVertical: 12, 
    borderRadius: RADIUS.md, 
    borderWidth: 1, 
    borderColor: COLORS.border,
    fontSize: 14,
    color: COLORS.textPrimary
  },
  cityPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.borderLight,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
  },
  cityText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
  defaultRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: SPACING.md, borderTopWidth: 1, borderTopColor: COLORS.borderLight, marginTop: SPACING.md },
  defaultTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  defaultSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  footer: { padding: SPACING.lg, backgroundColor: COLORS.background, borderTopWidth: 1, borderTopColor: COLORS.borderLight },
  saveBtn: { backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: RADIUS.xl, alignItems: 'center', ...SHADOWS.medium },
  saveBtnText: { color: COLORS.textWhite, fontSize: FONT_SIZES.lg, fontWeight: '800' },
});

export default AddAddressScreen;
