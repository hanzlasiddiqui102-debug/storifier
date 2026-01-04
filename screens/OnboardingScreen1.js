import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen1({ navigation }) {
 return (
  <View style={styles.container}>
   <StatusBar style="dark" />

   {/* Top Image Section */}
   <View style={styles.imageContainer}>
    <Image
     source={require('../assets/onboarding-Story.png')}
     style={styles.image}
     resizeMode="cover" // Or "contain" if the wave needs to be perfect, but cover usually better for full width
    />
   </View>

   {/* Bottom Content Section */}
   <View style={styles.contentContainer}>
    <Text style={styles.title}>
     Let’s hear a <Text style={styles.titleHighlight}>story</Text>{'\n'}from you
    </Text>
    <Text style={styles.subtitle}>
     Share and enjoy your interesting stories with other people.
    </Text>

    <TouchableOpacity
     style={styles.buttonContainer}
     onPress={() => navigation.navigate('Login')}
    >
     <LinearGradient
      colors={['#9C27B0', '#673AB7']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.button}
     >
      <Text style={styles.buttonText}>Lets Go</Text>
     </LinearGradient>
    </TouchableOpacity>

    <View style={styles.footer}>
     <Text style={styles.footerText}>Doesn’t Have Account? </Text>
     <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
      <Text style={styles.createAccountText}>Create Account</Text>
     </TouchableOpacity>
    </View>
   </View>
  </View>
 );
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#fff',
 },
 imageContainer: {
  width: '100%',
  height: height * 0.55, // Takes up roughly top 55%
  overflow: 'hidden',
  alignItems: 'center',
  justifyContent: 'flex-start',
 },
 image: {
  width: '100%',
  height: '100%',
 },
 contentContainer: {
  flex: 1,
  paddingHorizontal: 32,
  alignItems: 'center',
  paddingTop: 24,
 },
 title: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#000',
  textAlign: 'center',
  marginBottom: 16,
  lineHeight: 36,
 },
 titleHighlight: {
  color: '#D500F9', // Bright purple for highlight
 },
 subtitle: {
  fontSize: 16,
  color: '#666',
  textAlign: 'center',
  marginBottom: 40,
  lineHeight: 24,
 },
 buttonContainer: {
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
  marginBottom: 32,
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
  alignItems: 'center',
 },
 footerText: {
  color: '#333',
  fontSize: 14,
 },
 createAccountText: {
  color: '#D500F9',
  fontSize: 14,
  fontWeight: 'bold',
  textDecorationLine: 'underline',
 },
});
