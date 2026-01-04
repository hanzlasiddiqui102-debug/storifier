import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Dimensions, TextInput, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export default function SignupScreen({ navigation }) {
 const [showPassword, setShowPassword] = useState(false);
 const [showConfirmPassword, setShowConfirmPassword] = useState(false);
 const [formData, setFormData] = useState({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
 });

 return (
  <SafeAreaView style={styles.safeArea}>
   <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
    <StatusBar style="light" />

    {/* Wavy Header */}
    <View style={styles.headerContainer}>
     <Svg
      width={width}
      height={height * 0.25}
      viewBox={`0 0 ${width} ${height * 0.25}`}
      fill="none"
     >
      <Path
       d={`M0,0 L${width},0 L${width},${height * 0.15} 
                 Q${width * 0.7},${height * 0.25} ${width * 0.4},${height * 0.15} 
                 T0,${height * 0.15} Z`}
       fill="#AA00FF"
      />
     </Svg>
    </View>

    <View style={styles.formContainer}>
     <Text style={styles.title}>Create an Account</Text>

     {/* Full Name Input */}
     <View style={styles.inputWrapper}>
      <TextInput
       style={styles.input}
       placeholder="Full Name"
       placeholderTextColor="#999"
       value={formData.fullName}
       onChangeText={(text) => setFormData({ ...formData, fullName: text })}
      />
     </View>

     {/* Email Input */}
     <View style={styles.inputWrapper}>
      <TextInput
       style={styles.input}
       placeholder="Email"
       placeholderTextColor="#999"
       keyboardType="email-address"
       autoCapitalize="none"
       value={formData.email}
       onChangeText={(text) => setFormData({ ...formData, email: text })}
      />
     </View>

     {/* Password Input */}
     <View style={styles.inputWrapper}>
      <TextInput
       style={styles.input}
       placeholder="Password"
       placeholderTextColor="#999"
       secureTextEntry={!showPassword}
       value={formData.password}
       onChangeText={(text) => setFormData({ ...formData, password: text })}
      />
      <TouchableOpacity
       style={styles.eyeBtn}
       onPress={() => setShowPassword(!showPassword)}
      >
       <Ionicons
        name={showPassword ? "eye-off-outline" : "eye-outline"}
        size={22}
        color="#AAA"
       />
      </TouchableOpacity>
     </View>

     {/* Confirm Password Input */}
     <View style={styles.inputWrapper}>
      <TextInput
       style={styles.input}
       placeholder="Confirm Password"
       placeholderTextColor="#999"
       secureTextEntry={!showConfirmPassword}
       value={formData.confirmPassword}
       onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
      />
      <TouchableOpacity
       style={styles.eyeBtn}
       onPress={() => setShowConfirmPassword(!showConfirmPassword)}
      >
       <Ionicons
        name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
        size={22}
        color="#AAA"
       />
      </TouchableOpacity>
     </View>

     {/* Sign Up Button */}
     <View style={styles.buttonRow}>
      <TouchableOpacity
       style={styles.signupBtnWrapper}
       onPress={() => navigation.navigate('OTPVerification')}
      >
       <LinearGradient
        colors={['#8E2DE2', '#4A00E0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.signupBtn}
       >
        <Text style={styles.signupBtnText}>Sign Up</Text>
       </LinearGradient>
      </TouchableOpacity>
     </View>
    </View>

    {/* Footer */}
    <View style={styles.footer}>
     <Text style={styles.footerText}>
      Already Have An Account? <Text style={styles.signinLink} onPress={() => navigation.navigate('Login')}>Sign In</Text>
     </Text>
    </View>
   </ScrollView>
  </SafeAreaView>
 );
}

const styles = StyleSheet.create({
 safeArea: {
  flex: 1,
  backgroundColor: '#fff',
 },
 scrollContent: {
  flexGrow: 1,
 },
 headerContainer: {
  width: '100%',
  height: height * 0.22,
 },
 formContainer: {
  flex: 1,
  paddingHorizontal: 35,
  marginTop: -20,
 },
 title: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 40,
  textAlign: 'center',
 },
 inputWrapper: {
  width: '100%',
  height: 60,
  borderWidth: 1,
  borderColor: '#E1BEE7',
  borderRadius: 14,
  marginBottom: 20,
  justifyContent: 'center',
  paddingHorizontal: 20,
  position: 'relative',
 },
 input: {
  fontSize: 16,
  color: '#333',
  width: '100%',
 },
 eyeBtn: {
  position: 'absolute',
  right: 20,
  justifyContent: 'center',
  height: '100%',
 },
 buttonRow: {
  flexDirection: 'row',
  justifyContent: 'flex-end',
  marginTop: 20,
 },
 signupBtnWrapper: {
  width: 140,
  height: 54,
  borderRadius: 14,
  overflow: 'hidden',
  elevation: 4,
  shadowColor: '#6200EA',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 5,
 },
 signupBtn: {
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  alignItems: 'center',
 },
 signupBtnText: {
  color: '#fff',
  fontSize: 17,
  fontWeight: 'bold',
 },
 footer: {
  paddingVertical: 30,
  alignItems: 'center',
 },
 footerText: {
  fontSize: 15,
  color: '#000',
  fontWeight: '500',
 },
 signinLink: {
  color: '#AA00FF',
  fontWeight: '600',
 },
});
