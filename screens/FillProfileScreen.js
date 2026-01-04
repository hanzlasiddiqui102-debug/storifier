import React, { useState } from 'react';
import {
 StyleSheet,
 Text,
 View,
 ScrollView,
 TextInput,
 TouchableOpacity,
 StatusBar,
 SafeAreaView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function FillProfileScreen({ navigation }) {
 const [firstName, setFirstName] = useState('');
 const [lastName, setLastName] = useState('');
 const [email, setEmail] = useState('');
 const [phone, setPhone] = useState('');
 const [country, setCountry] = useState('United States');
 const [gender, setGender] = useState('Gender');
 const [address, setAddress] = useState('');

 return (
  <SafeAreaView style={styles.safeArea}>
   <StatusBar barStyle="dark-content" />

   {/* Header */}
   <View style={styles.header}>
    <TouchableOpacity
     style={styles.backButton}
     onPress={() => navigation.goBack()}
    >
     <Text style={styles.backArrow}>←</Text>
    </TouchableOpacity>
    <Text style={styles.headerTitle}>Fill your profile</Text>
    <View style={styles.headerSpacer} />
   </View>

   <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
    {/* Profile Picture Section */}
    <View style={styles.profileSection}>
     <View style={styles.profileImageContainer}>
      <View style={styles.profileImage}>
       <Text style={styles.profileText}></Text>
      </View>
      <TouchableOpacity style={styles.editPhotoIcon}>
       <Text style={styles.editIconText}>✎</Text>
      </TouchableOpacity>
     </View>
    </View>

    {/* Form Fields */}
    <View style={styles.formContainer}>
     {/* First Name */}
     <View style={styles.inputGroup}>
      <View style={styles.inputWrapper}>
       <TextInput
        style={styles.input}
        value={firstName}
        onChangeText={setFirstName}
        placeholder="First name"
        placeholderTextColor="#999"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>

     {/* Last Name */}
     <View style={styles.inputGroup}>
      <View style={styles.inputWrapper}>
       <TextInput
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
        placeholder="Last name"
        placeholderTextColor="#999"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>

     {/* Email */}
     <View style={styles.inputGroup}>
      <View style={styles.inputWrapper}>
       <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>

     {/* Phone Number */}
     <View style={styles.inputGroup}>
      <View style={styles.inputWrapper}>
       <Text style={styles.flagIcon}>🇺🇸</Text>
       <TextInput
        style={[styles.input, styles.phoneInput]}
        value={phone}
        onChangeText={setPhone}
        placeholder="Phone number"
        placeholderTextColor="#999"
        keyboardType="phone-pad"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>

     {/* Country and Gender Row */}
     <View style={styles.row}>
      {/* Country */}
      <View style={[styles.inputGroup, styles.halfWidth]}>
       <View style={styles.inputWrapper}>
        <Picker
         selectedValue={country}
         onValueChange={(itemValue) => setCountry(itemValue)}
         style={styles.picker}
        >
         <Picker.Item label="United States" value="United States" />
         <Picker.Item label="Canada" value="Canada" />
         <Picker.Item label="United Kingdom" value="United Kingdom" />
         <Picker.Item label="Australia" value="Australia" />
        </Picker>
       </View>
      </View>

      {/* Gender */}
      <View style={[styles.inputGroup, styles.halfWidth]}>
       <View style={styles.inputWrapper}>
        <Picker
         selectedValue={gender}
         onValueChange={(itemValue) => setGender(itemValue)}
         style={styles.picker}
        >
         <Picker.Item label="Gender" value="Gender" />
         <Picker.Item label="Female" value="Female" />
         <Picker.Item label="Male" value="Male" />
         <Picker.Item label="Other" value="Other" />
        </Picker>
       </View>
      </View>
     </View>

     {/* Address */}
     <View style={styles.inputGroup}>
      <View style={styles.inputWrapper}>
       <TextInput
        style={styles.input}
        value={address}
        onChangeText={setAddress}
        placeholder="Address"
        placeholderTextColor="#999"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>
    </View>

    {/* Save Button */}
    <View style={styles.buttonContainer}>
     <TouchableOpacity
      style={styles.saveButton}
      onPress={() => navigation.navigate('MainTabs')}
     >
      <Text style={styles.saveButtonText}>Save</Text>
     </TouchableOpacity>
    </View>

    <View style={styles.bottomSpacer} />
   </ScrollView>
  </SafeAreaView>
 );
}

const styles = StyleSheet.create({
 safeArea: {
  flex: 1,
  backgroundColor: '#fff',
 },
 header: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 20,
  paddingTop: 10,
  paddingBottom: 20,
 },
 backButton: {
  width: 40,
  height: 40,
  justifyContent: 'center',
 },
 backArrow: {
  fontSize: 24,
  color: '#000',
 },
 headerTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#000',
 },
 headerSpacer: {
  width: 40,
 },
 container: {
  flex: 1,
  backgroundColor: '#fff',
 },
 profileSection: {
  alignItems: 'center',
  marginTop: 10,
  marginBottom: 30,
 },
 profileImageContainer: {
  position: 'relative',
 },
 profileImage: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: '#E0E0E0',
  justifyContent: 'center',
  alignItems: 'center',
 },
 profileText: {
  fontSize: 36,
  fontWeight: '600',
  color: '#999',
 },
 editPhotoIcon: {
  position: 'absolute',
  right: 0,
  bottom: 0,
  width: 32,
  height: 32,
  borderRadius: 16,
  backgroundColor: '#fff',
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#C4A4E0',
 },
 formContainer: {
  paddingHorizontal: 20,
 },
 inputGroup: {
  marginBottom: 16,
 },
 inputWrapper: {
  backgroundColor: '#F9F7FF',
  borderRadius: 12,
  borderWidth: 1.5,
  borderColor: '#C4A4E0',
  paddingHorizontal: 16,
  paddingVertical: 14,
  flexDirection: 'row',
  alignItems: 'center',
 },
 input: {
  flex: 1,
  fontSize: 14,
  color: '#666',
 },
 phoneInput: {
  marginLeft: 8,
 },
 editIcon: {
  padding: 4,
 },
 editIconText: {
  fontSize: 18,
  color: '#666',
 },
 flagIcon: {
  fontSize: 20,
  marginRight: 4,
 },
 row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 12,
 },
 halfWidth: {
  flex: 1,
 },
 picker: {
  flex: 1,
  marginLeft: -12,
  color: '#666',
 },
 buttonContainer: {
  paddingHorizontal: 20,
  marginTop: 30,
 },
 saveButton: {
  backgroundColor: '#8B5FBF',
  borderRadius: 12,
  paddingVertical: 16,
  alignItems: 'center',
 },
 saveButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
 },
 bottomSpacer: {
  height: 40,
 },
});
