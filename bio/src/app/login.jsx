import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();

  // Form and biometric states
  const [fullName, setFullName] = useState('');
  const [matricule, setMatricule] = useState('');
  const [sensorStatus, setSensorStatus] = useState('Sensor Online - Ready');
  const [biometricVerified, setBiometricVerified] = useState(false);

  // Simulates tapping the circular SCAN button or "Verify Fingerprint & Check In"
  const handleBiometricScan = () => {
    setSensorStatus('Verifying Fingerprint...');
    setTimeout(() => {
      setBiometricVerified(true);
      setSensorStatus('Fingerprint Verified');
      Alert.alert('Biometric Scan', 'Fingerprint verified for attendance check-in.');
    }, 400);
  };

  // Handles full login with credentials + biometric verification
  const handleLoginWithCredentials = () => {
    if (!fullName.trim() || !matricule.trim()) {
      Alert.alert('Missing Details', 'Please enter both Full Name and Matricule.');
      return;
    }
    Alert.alert(
      'Login Submitted',
      `Student: ${fullName}\nMatricule: ${matricule}\nBiometric Verified: ${biometricVerified ? 'Yes' : 'Pending'}`
    );
  };

  const handleForgotMatricule = () => {
    Alert.alert(
      'Forgot Matricule',
      'Contact your faculty registrar or use your registered phone number to recover your Matricule.'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerTitleRow}>
            <MaterialCommunityIcons name="fingerprint" size={24} color="#3b82f6" />
            <Text style={styles.headerTitle}> Bio Attendance</Text>
          </View>
          <Text style={styles.headerSubtitle}>LOGIN</Text>
        </View>

        <View style={styles.securedBadge}>
          <Ionicons name="shield-checkmark" size={12} color="#10b981" />
          <Text style={styles.securedText}> SECURED</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Dark Hero Banner */}
        <View style={styles.heroCard}>
          <View style={styles.systemPill}>
            <View style={styles.systemDot} />
            <Text style={styles.systemPillText}>INSTITUTIONAL SYSTEM</Text>
          </View>

          <Text style={styles.heroTitle}>Bio Attendance</Text>
          <Text style={styles.heroSubtitle}>Student Portal Biometric Verification</Text>

          <View style={styles.beaconBar}>
            <Ionicons name="shield-checkmark-outline" size={14} color="#38bdf8" />
            <Text style={styles.beaconText}> BIOMETRIC LOGIN ACTIVE</Text>
          </View>
        </View>

        {/* Credentials & Biometric Scan Card */}
        <View style={styles.card}>
          {/* User Name Field */}
          <View style={styles.fieldHeaderRow}>
            <Text style={styles.label}>User Name</Text>
            <Text style={styles.fieldHint}>Full Name</Text>
          </View>
          <View style={styles.inputWrapper}>
            <Feather name="user" size={16} color="#9ca3af" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. John Doe"
              placeholderTextColor="#9ca3af"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          {/* Matricule Field */}
          <View style={styles.fieldHeaderRow}>
            <Text style={styles.label}>Matricule</Text>
            <View style={styles.hintWithIcon}>
              <Text style={styles.fieldHint}>Student ID </Text>
              <Ionicons name="information-circle-outline" size={14} color="#9ca3af" />
            </View>
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.hashIcon}>#</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. FE21A048"
              placeholderTextColor="#9ca3af"
              autoCapitalize="characters"
              value={matricule}
              onChangeText={setMatricule}
            />
          </View>

          {/* Sensor Status & Circular SCAN Button */}
          <View style={styles.scanSection}>
            <Text style={styles.sensorStatusText}>{sensorStatus}</Text>

            <TouchableOpacity
              style={[
                styles.scanCircle,
                biometricVerified && styles.scanCircleVerified,
              ]}
              onPress={handleBiometricScan}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="fingerprint" size={42} color="#ffffff" />
              <Text style={styles.scanCircleLabel}>SCAN</Text>
            </TouchableOpacity>

            <Text style={styles.scanInstruction}>
              Tap sensor or biometric reader to verify
            </Text>

            {/* Cyan / Teal Check-In Button */}
            <TouchableOpacity
              style={styles.verifyCheckInButton}
              onPress={handleBiometricScan}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="fingerprint" size={18} color="#0f172a" />
              <Text style={styles.verifyCheckInText}>
                {' '}
                Verify Fingerprint &amp; Check In
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Primary Dark Login Button */}
        <TouchableOpacity
          style={styles.primaryLoginButton}
          onPress={handleLoginWithCredentials}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryLoginText}>
            Login with Credentials &amp; Biometrics
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#ffffff" />
        </TouchableOpacity>

        {/* Forgot Matricule & New Student Register Row */}
        <View style={styles.helperLinksRow}>
          <TouchableOpacity
            style={styles.forgotRow}
            onPress={handleForgotMatricule}
          >
            <Ionicons name="help-circle-outline" size={15} color="#475569" />
            <Text style={styles.forgotText}> Forgot Matricule?</Text>
          </TouchableOpacity>

          <View style={styles.registerPromptRow}>
            <Text style={styles.newStudentText}>New student? </Text>
            <TouchableOpacity onPress={() => router.push('/')}>
              <Text style={styles.registerLinkText}>Register account</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Bottom Navigation Bar (Register | Login) */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push('/')}
        >
          <Feather name="user-plus" size={18} color="#64748b" />
          <Text style={styles.tabLabelInactive}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.tabItem, styles.tabItemActive]}>
          <MaterialCommunityIcons name="fingerprint" size={18} color="#1d4ed8" />
          <Text style={styles.tabLabelActive}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerLeft: {
    flexDirection: 'column',
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#64748b',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 2,
    marginLeft: 28,
  },
  securedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  securedText: {
    color: '#059669',
    fontSize: 11,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 16,
  },
  heroCard: {
    backgroundColor: '#0f172a',
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
  },
  systemPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1e293b',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },
  systemDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#38bdf8',
    marginRight: 6,
  },
  systemPillText: {
    color: '#cbd5e1',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 12,
  },
  beaconBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  beaconText: {
    color: '#7dd3fc',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  fieldHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e293b',
  },
  fieldHint: {
    fontSize: 12,
    color: '#94a3b8',
  },
  hintWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 14,
  },
  inputIcon: {
    marginRight: 8,
  },
  hashIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#9ca3af',
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: '#0f172a',
  },
  scanSection: {
    alignItems: 'center',
    paddingTop: 6,
  },
  sensorStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0284c7',
    marginBottom: 12,
  },
  scanCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#0284c7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#bae6fd',
    marginBottom: 12,
  },
  scanCircleVerified: {
    backgroundColor: '#059669',
    borderColor: '#a7f3d0',
  },
  scanCircleLabel: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 2,
  },
  scanInstruction: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 14,
  },
  verifyCheckInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#22d3ee',
    paddingVertical: 12,
    borderRadius: 10,
  },
  verifyCheckInText: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '700',
  },
  primaryLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 12,
    gap: 8,
  },
  primaryLoginText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  helperLinksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  forgotRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  forgotText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '500',
  },
  registerPromptRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newStudentText: {
    fontSize: 12,
    color: '#64748b',
  },
  registerLinkText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '700',
  },
  bottomTabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 8,
  },
  tabItemActive: {
    backgroundColor: '#eff6ff',
  },
  tabLabelInactive: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 2,
  },
  tabLabelActive: {
    fontSize: 11,
    color: '#1d4ed8',
    fontWeight: '700',
    marginTop: 2,
  },
});