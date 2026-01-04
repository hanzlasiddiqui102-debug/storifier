import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');

export default function WithdrawScreen({ navigation }) {
 const earningsData = [
  { day: 'Mon', value: 80 },
  { day: 'Tues', value: 60 },
  { day: 'Wed', value: 60 },
  { day: 'Thu', value: 45 },
  { day: 'Fri', value: 45, highlighted: true },
  { day: 'Sun', value: 45 },
  { day: 'Sat', value: 45 },
 ];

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

    {/* Balance Card */}
    <View style={styles.balanceCardContainer}>
     <View style={styles.balanceCard}>
      <Text style={styles.balanceLabel}>Current Balance</Text>
      <Text style={styles.balanceAmount}>$2568.09</Text>

      <TouchableOpacity
       style={styles.withdrawBtnWrapper}
       activeOpacity={0.8}
       onPress={() => navigation.navigate('WithdrawSuccess')}
      >
       <LinearGradient
        colors={['#D500F9', '#6200EA']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
        style={styles.withdrawButton}
       >
        <Text style={styles.withdrawText}>Withdraw</Text>
       </LinearGradient>
      </TouchableOpacity>
     </View>
    </View>

    {/* Earnings Section */}
    <View style={styles.earningsSection}>
     <Text style={styles.earningsTitle}>7 days earnings</Text>

     <View style={styles.chartContainer}>
      {earningsData.map((item, index) => (
       <View key={index} style={styles.chartBarWrapper}>
        <View style={[styles.chartBar, { height: item.value * 2 }]}>
         {item.highlighted && (
          <View style={styles.highlightBadge}>
           <View style={styles.badgeLine} />
          </View>
         )}
        </View>
        <Text style={styles.dayLabel}>{item.day}</Text>
       </View>
      ))}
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
 balanceCardContainer: {
  paddingHorizontal: 25,
  marginTop: 10,
 },
 balanceCard: {
  backgroundColor: '#F5F5F5',
  borderRadius: 10,
  paddingVertical: 40,
  alignItems: 'center',
  justifyContent: 'center',
 },
 balanceLabel: {
  fontSize: 16,
  color: '#444',
  fontWeight: '500',
  marginBottom: 10,
 },
 balanceAmount: {
  fontSize: 34,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 25,
 },
 withdrawBtnWrapper: {
  width: 200,
  borderRadius: 8,
  overflow: 'hidden',
 },
 withdrawButton: {
  height: 48,
  justifyContent: 'center',
  alignItems: 'center',
 },
 withdrawText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
 },
 earningsSection: {
  marginTop: 40,
  paddingHorizontal: 30,
 },
 earningsTitle: {
  fontSize: 18,
  fontWeight: '600',
  color: '#333',
  marginBottom: 30,
 },
 chartContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  height: 200,
 },
 chartBarWrapper: {
  alignItems: 'center',
  width: (width - 60) / 7,
 },
 chartBar: {
  width: 4,
  backgroundColor: '#D500F9',
  borderRadius: 2,
  marginBottom: 10,
  position: 'relative',
 },
 highlightBadge: {
  position: 'absolute',
  top: -20,
  left: -12,
  width: 28,
  height: 12,
  backgroundColor: '#D500F9',
  borderRadius: 6,
  justifyContent: 'center',
  alignItems: 'center',
 },
 badgeLine: {
  width: 4,
  height: 1,
  backgroundColor: '#D500F9', // Placeholder if needed
 },
 dayLabel: {
  fontSize: 10,
  color: '#999',
  fontWeight: '500',
 },
});
