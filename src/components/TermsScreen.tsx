import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

interface TermsScreenProps {
  isDarkTheme: boolean;
  onClose: () => void;
}

export const TermsScreen: React.FC<TermsScreenProps> = ({
  isDarkTheme,
  onClose,
}: TermsScreenProps) => {
  const theme = {
    background: isDarkTheme ? "#0B121F" : "#F8FAFC",
    card: isDarkTheme ? "#142035" : "#FFFFFF",
    cardSecondary: isDarkTheme ? "#1E293B" : "#F1F5F9",
    text: isDarkTheme ? "#F8FAFC" : "#0F172A",
    secondary: isDarkTheme ? "#94A3B8" : "#64748B",
    primary: isDarkTheme ? "#FACC15" : "#1E3A8A",
    primaryText: isDarkTheme ? "#0B121F" : "#FFFFFF",
  };

  return (
    <SafeAreaView style={termsStyles.container}>
      <StatusBar
        barStyle={isDarkTheme ? "light-content" : "dark-content"}
        backgroundColor={theme.background}
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: 6,
          paddingBottom: 14,
          backgroundColor: theme.background,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor:
            isDarkTheme ? "#263449" : "#E2E8F0",
          zIndex: 30,
        }}
      >
        <TouchableOpacity
          onPress={onClose}
          activeOpacity={0.7}
          style={{
            padding: 10,
            marginRight: 8,
          }}
        >
          <Ionicons
            name="arrow-back-outline"
            size={20}
            color={theme.primary}
          />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 23,
              fontWeight: "800",
              color: theme.text,
            }}
          >
            Terms and Conditions
          </Text>
          <Text
            style={{
              fontSize: 17,
              color: theme.secondary,
              marginTop: 2,
            }}
          >
            PROJECT P.A.T.R.O.L
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 16,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={true}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[termsStyles.termsTitle, { color: theme.text }]}>
          Terms and Conditions
        </Text>
        <Text style={[termsStyles.termsSystemName, { color: theme.secondary }]}>
          System Name: PROJECT P.A.T.R.O.L (Personnel App Tracking and Real-Time Online Deployment Monitoring)
        </Text>

        {/* 1. Acceptance of Terms */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          1. Acceptance of Terms
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          By downloading, installing, accessing, or using the PROJECT P.A.T.R.O.L mobile application and associated tracking systems on your personal cellular device, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not install or use the system.
        </Text>

        {/* 2. Purpose of the System */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          2. Purpose of the System
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          PROJECT P.A.T.R.O.L is designed and deployed solely for official monitoring, personnel safety, dispatch efficiency, and real-time location tracking of patrollers/personnel during active duty or scheduled patrol shifts.
        </Text>

        {/* 3. Use of Personal Devices */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          3. Use of Personal Devices
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Authorized Usage: You consent to the installation and execution of the PROJECT P.A.T.R.O.L application on your personal mobile phone for official duty purposes.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Device Maintenance & Battery/Data: Users are responsible for maintaining their personal devices in working condition. While the app is optimized to minimize data and battery usage, users acknowledge that real-time GPS tracking consumes device battery and cellular data.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Security Requirements: Users must maintain standard device security controls (e.g., passcode, PIN, or biometric lock) on personal devices running the application.
        </Text>

        {/* 4. Location Tracking & Privacy */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          4. Location Tracking & Privacy
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Scope of Tracking: The system accesses and collects real-time Global Positioning System (GPS) data, cellular location data, and related telemetry from your device only when you are checked in for an active patrol shift or duty period.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Off-Duty Privacy: Location tracking is designed to operate during designated operational hours or active status sessions. Off-duty tracking is strictly prohibited, and users may toggle or log out of active-duty status upon completing their shift.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Data Access & Storage: Location data collected by the system is accessible only by authorized administrators, dispatchers, and command personnel. Data is retained in accordance with applicable records management and privacy laws.
        </Text>

        {/* 5. User Responsibilities & Code of Conduct */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          5. User Responsibilities & Code of Conduct
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Active Status Integrity: Patrollers must log into the system at the start of their shift and log out upon completion. Attempting to tamper with, mock, or spoof GPS signals is strictly prohibited and subject to disciplinary action.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Unauthorized Modifications: Users shall not reverse engineer, decompile, modify, or attempt to bypass any security features or location verification protocols of the system.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Reporting Issues: Any technical failure, loss of personal device, or app malfunction during duty must be reported immediately to system administrators or supervisors.
        </Text>

        {/* 6. Data Security & Confidentiality */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          6. Data Security & Confidentiality
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • All data transmitted between your personal device and the PROJECT P.A.T.R.O.L server is encrypted in transit and at rest.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • Users must keep account login credentials secure and confidential. Sharing accounts or credentials with unauthorized individuals is strictly prohibited.
        </Text>

        {/* 7. Limitation of Liability */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          7. Limitation of Liability
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • PROJECT P.A.T.R.O.L. is provided as a tool to support operational efficiency and situational awareness. It does not replace standard emergency response protocols or primary voice communications.
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          • The system management is not liable for personal device wear-and-tear, hardware damage, or data overage charges incurred while using the system, except as provided by official organizational reimbursement policies.
        </Text>

        {/* 8. Modifications to Terms */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          8. Modifications to Terms
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          The organization reserves the right to update or modify these Terms and Conditions at any time. Continued use of PROJECT P.A.T.R.O.L after any updates constitutes acceptance of the revised terms.
        </Text>

        {/* 9. Contact & Support */}
        <Text style={[termsStyles.termsClause, { color: theme.primary }]}>
          9. Contact & Support
        </Text>
        <Text style={[termsStyles.termsBody, { color: theme.text }]}>
          For technical support, privacy inquiries, or reporting system issues, contact your administrative supervisor or the PROJECT P\.A.T.R.O.L System Administrator.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const termsStyles = StyleSheet.create({
  container: { flex: 1 },
  termsTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 12,
    textAlign: "center",
  },
  termsSystemName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#94A3B8",
    marginBottom: 18,
    textAlign: "center",
  },
  termsClause: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 6,
  },
  termsBody: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 10,
    textAlign: "left",
  },
});
