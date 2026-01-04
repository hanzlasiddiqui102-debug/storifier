import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function OTPVerificationScreen({ navigation }) {
 const [otp, setOtp] = useState(['', '', '', '',]);
 const inputRefs = useRef([]);
 const [timer, setTimer] = useState(86); // 01:26 = 86 seconds

 useEffect(() => {
  const interval = setInterval(() => {
   setTimer((prev) => (prev > 0 ? prev - 1 : 0));
  }, 1000);
  return () => clearInterval(interval);
 }, []);

 const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
 };

 const handleOtpChange = (text, index) => {
  const newOtp = [...otp];
  newOtp[index] = text;
  setOtp(newOtp);

  // Auto-focus next input
  if (text && index < 3) {
   inputRefs.current[index + 1].focus();
  }
 };

 const handleBackspace = (text, index) => {
  if (!text && index > 0) {
   inputRefs.current[index - 1].focus();
  }
 }

 return (
  <SafeAreaView style={styles.safeArea}>
   <View style={styles.container}>
    <StatusBar style="dark" />

    {/* Header */}
    <View style={styles.header}>
     <TouchableOpacity
      style={styles.backButton}
      onPress={() => navigation.goBack()}
     >
      <Ionicons name="arrow-back" size={24} color="black" />
     </TouchableOpacity>
     <Text style={styles.headerTitle}>OTP Verification</Text>
     <View style={{ width: 24 }} /> {/* Spacer for centering if needed, or just let title take space */}
    </View>

    <View style={styles.contentContainer}>

     <View style={styles.textContainer}>
      <Text style={styles.instructions}>
       Please Check Your Email
      </Text>
      <Text style={styles.emailText}>
       Imanefh28@Gmail.Com To See The
      </Text>
      <Text style={styles.instructions}>
       Verification Code
      </Text>
     </View>

     <Text style={styles.otpLabel}>OTP Code</Text>

     <View style={styles.otpContainer}>
      {otp.map((digit, index) => (
       <TextInput
        key={index}
        ref={(ref) => (inputRefs.current[index] = ref)}
        style={styles.otpInput}
        keyboardType="number-pad"
        maxLength={1}
        value={digit}
        onChangeText={(text) => {
         handleOtpChange(text, index);
         if (!text) handleBackspace(text, index);
        }}
        selectTextOnFocus
        selectionColor="#9C27B0"
       />
      ))}
     </View>

     <TouchableOpacity
      style={styles.buttonContainer}
      onPress={() => navigation.navigate('FillProfile')}
     >
      <LinearGradient
       colors={['#9C27B0', '#673AB7']} // Purple gradient
       start={{ x: 0, y: 0 }}
       end={{ x: 1, y: 0 }}
       style={styles.button}
      >
       <Text style={styles.buttonText}>Verify</Text>
      </LinearGradient>
     </TouchableOpacity>

     <View style={styles.footerRow}>
      <Text style={styles.resendText}>Resend code</Text>
      <Text style={styles.timerText}>{formatTime(timer)}</Text>
     </View>

    </View>
   </View>
  </SafeAreaView>
 );
}

const styles = StyleSheet.create({
 safeArea: {
  flex: 1,
  backgroundColor: '#fff',
 },
 container: {
  flex: 1,
  backgroundColor: '#fff',
  paddingTop: Platform.OS === 'android' ? 40 : 10,
 },
 header: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
  marginBottom: 40,
  justifyContent: 'space-between'
  // If we want 'Center' title with back button left, this works. 
  // Or we can justify 'flex-start' and add margin.
 },
 backButton: {
  padding: 8,
  marginLeft: -8, // alignment adjustment
 },
 headerTitle: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#000',
  flex: 1,
  textAlign: 'center',
  marginRight: 24 // Balance the back button for visual center
 },
 contentContainer: {
  flex: 1,
  paddingHorizontal: 24,
 },
 textContainer: {
  alignItems: 'center',
  marginBottom: 40,
 },
 instructions: {
  fontSize: 16,
  color: '#666', // Gray text
  textAlign: 'center',
  lineHeight: 24,
 },
 emailText: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  textAlign: 'center',
  lineHeight: 24,
 },
 otpLabel: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 16,
  textAlign: 'left',
 },
 otpContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 30,
 },
 otpInput: {
  width: 70,
  height: 70,
  borderRadius: 16,
  backgroundColor: '#F7F7F7', // Very light grey/white smoke
  fontSize: 24,
  fontWeight: 'bold',
  textAlign: 'center',
  color: '#000',
  // Remove border for filled look, or keep very subtle
  borderWidth: 0,
 },
 buttonContainer: {
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
  marginBottom: 24,
 },
 button: {
  width: '100%',
  height: 56,
  justifyContent: 'center',
  alignItems: 'center',
 },
 buttonText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
 },
 footerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
 },
 resendText: {
  color: '#666',
  fontSize: 14,
 },
 timerText: {
  color: '#666',
  fontSize: 14,
 }
});
