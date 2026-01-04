import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Dimensions, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');

export default function WithdrawSuccessScreen({ navigation }) {
 return (
  <SafeAreaView style={styles.safeArea}>
   <View style={styles.mainContainer}>
    <StatusBar style="dark" />

    {/* Header */}
    <View style={styles.header}>
     <TouchableOpacity
      style={styles.backButton}
      onPress={() => navigation.goBack()}
     >
      <Ionicons name="arrow-back" size={26} color="#000" />
     </TouchableOpacity>
    </View>

    <View style={styles.content}>
     {/* Success Icon */}
     <View style={styles.iconContainer}>
      <LinearGradient
       colors={['#D500F9', '#6200EA']}
       style={styles.iconGradient}
      >
       <Ionicons name="checkmark" size={60} color="#fff" />
      </LinearGradient>
     </View>

     {/* Amount and Status */}
     <Text style={styles.amountText}>$258.09</Text>
     <Text style={styles.statusText}>
      You have successfully withdrawn{'\n'}$268.06 from your account
     </Text>

     {/* Transaction Details Card */}
     <View style={styles.detailsCard}>
      <View style={styles.detailRow}>
       <Text style={styles.detailLabel}>Transaction</Text>
       <Text style={styles.detailValue}>$289.60</Text>
      </View>
      <View style={styles.detailRow}>
       <Text style={styles.detailLabel}>Total Balance</Text>
       <Text style={styles.detailValue}>$2678.80</Text>
      </View>
      <View style={styles.detailRow}>
       <Text style={styles.detailLabel}>Date</Text>
       <Text style={styles.detailValue}>12,03,2023</Text>
      </View>
      <View style={styles.detailRow}>
       <Text style={styles.detailLabel}>Payment Method</Text>
       <View style={styles.paymentMethod}>
        <Ionicons name="logo-paypal" size={18} color="#003087" />
        <Text style={styles.paymentText}>PayPal</Text>
       </View>
      </View>
     </View>
    </View>

    {/* Action Button Container (above bottom bar) */}
    <View style={styles.actionButtonContainer}>
     <TouchableOpacity
      style={styles.receiptBtnWrapper}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('MainTabs')}
     >
      <LinearGradient
       colors={['#D500F9', '#6200EA']}
       start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
       style={styles.receiptButton}
      >
       <Text style={styles.receiptText}>Download Receipt</Text>
      </LinearGradient>
     </TouchableOpacity>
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
 mainContainer: {
  flex: 1,
 },
 header: {
  height: 60,
  justifyContent: 'center',
  paddingHorizontal: 20,
  marginTop: Platform.OS === 'android' ? 10 : 0,
 },
 backButton: {
  width: 40,
  height: 40,
  justifyContent: 'center',
 },
 content: {
  alignItems: 'center',
  paddingHorizontal: 30,
  paddingBottom: 180, // Space for the absolute button and bottom bar
 },
 iconContainer: {
  width: 140,
  height: 140,
  borderRadius: 70,
  marginTop: 20,
  padding: 10,
  backgroundColor: '#fff',
  borderWidth: 1.5,
  borderColor: '#D500F9',
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 10,
  shadowColor: '#D500F9',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.2,
  shadowRadius: 12,
 },
 iconGradient: {
  width: '100%',
  height: '100%',
  borderRadius: 60,
  justifyContent: 'center',
  alignItems: 'center',
 },
 amountText: {
  fontSize: 38,
  fontWeight: 'bold',
  color: '#000',
  marginTop: 25,
 },
 statusText: {
  fontSize: 15,
  color: '#666',
  textAlign: 'center',
  marginTop: 15,
  lineHeight: 22,
  fontWeight: '500',
 },
 detailsCard: {
  backgroundColor: '#F7F7F7',
  borderRadius: 15,
  width: '100%',
  padding: 25,
  marginTop: 30,
 },
 detailRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 20,
 },
 detailLabel: {
  fontSize: 14,
  color: '#666',
  fontWeight: '500',
 },
 detailValue: {
  fontSize: 14,
  color: '#444',
  fontWeight: '600',
 },
 paymentMethod: {
  flexDirection: 'row',
  alignItems: 'center',
 },
 paymentText: {
  fontSize: 14,
  color: '#003087',
  fontWeight: 'bold',
  marginLeft: 6,
 },
 actionButtonContainer: {
  position: 'absolute',
  bottom: 100, // Increased to 120 to provide a clear gap above the bottom bar and FAB
  left: 0,
  right: 0,
  paddingHorizontal: 30,
  zIndex: 5,
 },
 receiptBtnWrapper: {
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
  elevation: 4,
  shadowColor: '#6200EA',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 5,
 },
 receiptButton: {
  height: 56,
  justifyContent: 'center',
  alignItems: 'center',
 },
 receiptText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
  letterSpacing: 0.5
 },
});
