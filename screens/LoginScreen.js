import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [passwordVisible, setPasswordVisible] = useState(false);

 return (
  <View style={styles.container}>
   <StatusBar style="dark" />

   {/* Header Wave Image */}
   <View style={styles.headerContainer}>
    <Image
     source={require('../assets/login.png')}
     style={styles.headerImage}
     resizeMode="cover"
    />
   </View>

   <View style={styles.contentContainer}>
    <Text style={styles.title}>Login</Text>
    <Text style={styles.subtitle}>Please Sign In To Continue</Text>

    {/* Email Input */}
    <View style={styles.inputContainer}>
     <TextInput
      style={styles.input}
      placeholder="Email"
      placeholderTextColor="#999"
      value={email}
      onChangeText={setEmail}
      keyboardType="email-address"
      autoCapitalize="none"
     />
    </View>

    {/* Password Input */}
    <View style={styles.inputContainer}>
     <TextInput
      style={styles.input}
      placeholder="Password"
      placeholderTextColor="#999"
      value={password}
      onChangeText={setPassword}
      secureTextEntry={!passwordVisible}
     />
     <TouchableOpacity
      style={styles.eyeIcon}
      onPress={() => setPasswordVisible(!passwordVisible)}
     >
      <Ionicons
       name={passwordVisible ? "eye-off-outline" : "eye-outline"}
       size={24}
       color="#999"
      />
     </TouchableOpacity>
    </View>

    <TouchableOpacity style={styles.forgotPassword}>
     <Text style={styles.forgotPasswordText}>Forget Password?</Text>
    </TouchableOpacity>

    {/* Login Button */}
    <TouchableOpacity
     style={styles.buttonContainer}
     onPress={() => navigation.navigate('MainTabs')}
    >
     <LinearGradient
      colors={['#9C27B0', '#673AB7']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.button}
     >
      <Text style={styles.buttonText}>Login</Text>
     </LinearGradient>
    </TouchableOpacity>
   </View>

   {/* Footer */}
   <View style={styles.footer}>
    <Text style={styles.footerText}>Don't Have An Account? </Text>
    <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
     <Text style={styles.createAccountText}>Create Account</Text>
    </TouchableOpacity>
   </View>
  </View>
 );
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#fff',
 },
 headerContainer: {
  width: '100%',
  height: 250, // Adjust based on the wave image aspect ratio
  overflow: 'hidden',
  alignItems: 'center',
 },
 headerImage: {
  width: '100%',
  height: '100%',
 },
 contentContainer: {
  flex: 1,
  paddingHorizontal: 24,
  paddingTop: 20,
 },
 title: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 8,
 },
 subtitle: {
  fontSize: 16,
  color: '#888',
  marginBottom: 32,
 },
 inputContainer: {
  marginBottom: 16,
  position: 'relative',
 },
 input: {
  width: '100%',
  height: 56,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  borderRadius: 12,
  paddingHorizontal: 16,
  fontSize: 16,
  color: '#333',
  backgroundColor: '#fff',
 },
 eyeIcon: {
  position: 'absolute',
  right: 16,
  top: 16,
 },
 forgotPassword: {
  alignSelf: 'flex-end',
  marginBottom: 32,
 },
 forgotPasswordText: {
  color: '#9C27B0', // Purple color
  fontSize: 14,
  fontWeight: '600',
 },
 buttonContainer: {
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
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
 footer: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  paddingBottom: 40,
 },
 footerText: {
  color: '#333',
  fontSize: 14,
 },
 createAccountText: {
  color: '#9C27B0',
  fontSize: 14,
  fontWeight: 'bold',
  textDecorationLine: 'underline',
 },
});
