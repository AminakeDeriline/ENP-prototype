import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [matricule, setMatricule] = useState('');
  const [faculty, setFaculty] = useState('');
  const [department, setDepartment] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [samples, setSamples] = useState(1);

  const handleScan = () => {
    if (samples < 3) {
      setSamples(samples + 1);
    } else {
      alert('Fingerprint scanning complete!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <MaterialCommunityIcons name="fingerprint" size={24} color="#3b82f6" />
          <Text style={styles.headerTitle}> Bio Attendance</Text>
        </View>
        <View style={styles.badge}>
          <Ionicons name="shield-checkmark" size={12} color="#10b981" />
          <Text style={styles.badgeText}> SECURED</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Dark Step Indicator Banner */}
        <View style={styles.stepContainerDark}>
          <View style={styles.stepIconBox}>
            <Ionicons name="school" size={24} color="#3b82f6" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.stepTitleDark}>Student Biometric Registration</Text>
            <Text style={styles.stepDescDark}>Enroll fingerprint & student academic profile</Text>
          </View>
          <Ionicons name="shield-outline" size={28} color="#334155" style={styles.stepShieldIcon} />
        </View>

        {/* Biometric Touch Sensor Card */}
        <View style={styles.card}>
          <View style={styles.sensorBox}>
            <MaterialCommunityIcons name="fingerprint" size={60} color="#3b82f6" />
            <Text style={styles.sensorReady}>Ready to scan index finger</Text>
            <Text style={styles.sensorSub}>Tap sensor or finger firmly against reader</Text>
            
            <View style={styles.sampleRow}>
              <Text style={styles.sampleLabel}>SAMPLES:</Text>
              <Text style={styles.sampleCount}> {samples} / 3</Text>
            </View>

            <TouchableOpacity style={styles.scanButton} onPress={handleScan}>
              <Ionicons name="radio" size={18} color="#fff" />
              <Text style={styles.scanButtonText}> Scan & Register Fingerprint</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Academic Credentials Section */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="school-outline" size={20} color="#3b82f6" />
            <Text style={styles.sectionTitle}> Academic Credentials</Text>
          </View>

          <Text style={styles.label}>Student Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Sandra Ndive Nkongho"
            placeholderTextColor="#9ca3af"
            value={fullName}
            onChangeText={setFullName}
          />
          <Text style={styles.helperText}>As recorded in university admission registrar</Text>

          <Text style={styles.label}>Matricule / Student ID *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. FE21A048"
            placeholderTextColor="#9ca3af"
            value={matricule}
            onChangeText={setMatricule}
          />
          <Text style={styles.helperText}>Used for terminal scan matching and kiosk check-in</Text>

          <Text style={styles.label}>School / Faculty *</Text>
          <TouchableOpacity style={styles.dropdownInput}>
            <Text style={styles.dropdownText}>{faculty || 'Select Faculty...'}</Text>
            <Ionicons name="chevron-down" size={16} color="#6b7280" />
          </TouchableOpacity>

          <Text style={styles.label}>Department *</Text>
          <TouchableOpacity style={styles.dropdownInput}>
            <Text style={styles.dropdownText}>{department || 'Select Department...'}</Text>
            <Ionicons name="chevron-down" size={16} color="#6b7280" />
          </TouchableOpacity>

          <Text style={styles.label}>Mobile Phone Number *</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCodeBox}>
              <Text style={styles.countryCodeText}>🇨🇲 +237</Text>
            </View>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="671 23 45 67"
              placeholderTextColor="#9ca3af"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>
          <Text style={styles.helperText}>Used for SMS attendance warnings and OTP verification</Text>
        </View>

        {/* Portal Password Protection */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="lock-closed-outline" size={20} color="#3b82f6" />
            <Text style={styles.sectionTitle}> Portal Password Protection</Text>
          </View>

          <Text style={styles.label}>Create Student Password *</Text>
          <TextInput
            style={styles.input}
            placeholder="Minimum 8 characters"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>Confirm Password *</Text>
          <TextInput
            style={styles.input}
            placeholder="Re-enter password"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <View style={styles.noticeBox}>
            <Ionicons name="hardware-chip-outline" size={18} color="#3b82f6" />
            <Text style={styles.noticeText}>
              Hardware Biometric Binding: Enrolled templates are encrypted.
            </Text>
          </View>
        </View>

        {/* Complete Registration Button */}
        <TouchableOpacity
          style={styles.completeButton}
          onPress={() => router.push('/login')}
        >
          <Ionicons name="checkmark-circle" size={20} color="#fff" />
          <Text style={styles.completeButtonText}>
            Complete Student Registration
          </Text>
        </TouchableOpacity>

        {/* Login Footer Link */}
        <View style={styles.footerLinkContainer}>
          <Text style={styles.footerText}>Already registered? </Text>
          <TouchableOpacity>
            <Text style={styles.footerLinkText}>Login with Matricule</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8fafc' 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerTitleRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  headerTitle: { 
    color: '#ffffff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#064e3b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: { 
    color: '#34d399', 
    fontSize: 11, 
    fontWeight: 'bold' 
  },
  scrollContent: { 
    padding: 16 
  },
  stepContainerDark: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  stepIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  stepTitleDark: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#ffffff' 
  },
  stepDescDark: { 
    fontSize: 12, 
    color: '#94a3b8', 
    marginTop: 2 
  },
  stepShieldIcon: {
    marginLeft: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sensorBox: { 
    alignItems: 'center', 
    paddingVertical: 10 
  },
  sensorReady: { 
    fontSize: 15, 
    fontWeight: 'bold', 
    color: '#1e293b', 
    marginTop: 8 
  },
  sensorSub: { 
    fontSize: 12, 
    color: '#64748b', 
    marginTop: 2 
  },
  sampleRow: { 
    flexDirection: 'row', 
    marginTop: 10, 
    marginBottom: 12 
  },
  sampleLabel: { 
    fontSize: 12, 
    color: '#64748b' 
  },
  sampleCount: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    color: '#3b82f6' 
  },
  scanButton: {
    flexDirection: 'row',
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  scanButtonText: { 
    color: '#ffffff', 
    fontWeight: 'bold', 
    fontSize: 14 
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 8,
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#1e293b' 
  },
  label: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: '#334155', 
    marginBottom: 6 
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1e293b',
    marginBottom: 4,
  },
  helperText: { 
    fontSize: 11, 
    color: '#64748b', 
    marginBottom: 14 
  },
  dropdownInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  dropdownText: { 
    fontSize: 14, 
    color: '#9ca3af' 
  },
  phoneRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 4 
  },
  countryCodeBox: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 11,
    marginRight: 8,
  },
  countryCodeText: { 
    fontSize: 13, 
    fontWeight: '500', 
    color: '#1e293b' 
  },
  noticeBox: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 8,
    alignItems: 'flex-start',
    marginTop: 4,
  },
  noticeText: { 
    fontSize: 11, 
    color: '#475569', 
    marginLeft: 8, 
    flex: 1, 
    lineHeight: 16 
  },
  completeButton: {
    flexDirection: 'row',
    backgroundColor: '#0f172a',
    borderRadius: 10,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    elevation: 3,
  },
  completeButtonText: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  footerLinkContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 10,
  },
  footerText: { 
    fontSize: 13, 
    color: '#64748b' 
  },
  footerLinkText: { 
    fontSize: 13, 
    color: '#3b82f6', 
    fontWeight: 'bold' 
  },
});