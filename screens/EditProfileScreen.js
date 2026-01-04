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
import { LinearGradient } from 'expo-linear-gradient';

export default function EditProfileScreen({ navigation }) {
 const [name, setName] = useState('Julia Macavoy');
 const [bio, setBio] = useState('S. A Luctus Justo Congue In. Praesent Congue Justo Nullam Non Purus Eget Mi Tincidunt Tincidunt. Vivamus');
 const [email, setEmail] = useState('youremail@domain.com');
 const [phone, setPhone] = useState('123-456-7890');
 const [country, setCountry] = useState('United States');
 const [gender, setGender] = useState('Female');

 return (
  <SafeAreaView style={styles.safeArea}>
   <StatusBar barStyle="dark-content" />

   {/* Header with Back Button */}
   <View style={styles.header}>
    <TouchableOpacity
     style={styles.backButton}
     onPress={() => navigation.goBack()}
    >
     <Text style={styles.backArrow}>←</Text>
    </TouchableOpacity>
   </View>

   <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
    {/* Profile Picture Section */}
    <View style={styles.profileSection}>
     <View style={styles.profileImageContainer}>
      <View style={styles.profileImage}>
       <Text style={styles.profileInitials}>JM</Text>
      </View>
     </View>
     <Text style={styles.profileName}>Julia Macavoy</Text>
    </View>

    {/* Form Fields */}
    <View style={styles.formContainer}>
     {/* Full Name */}
     <View style={styles.inputGroup}>
      <Text style={styles.label}>Full name</Text>
      <View style={styles.inputWrapper}>
       <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor="#999"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>

     {/* Bio */}
     <View style={styles.inputGroup}>
      <Text style={styles.label}>Bio</Text>
      <View style={[styles.inputWrapper, styles.bioWrapper]}>
       <TextInput
        style={[styles.input, styles.bioInput]}
        value={bio}
        onChangeText={setBio}
        placeholder="Tell your story..."
        placeholderTextColor="#999"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
       />
       <TouchableOpacity style={styles.editIcon}>
        <Text style={styles.editIconText}>✎</Text>
       </TouchableOpacity>
      </View>
     </View>

     {/* Email */}
     <View style={styles.inputGroup}>
      <Text style={styles.label}>Email</Text>
      <View style={styles.inputWrapper}>
       <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="your.email@domain.com"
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
      <Text style={styles.label}>Phone number</Text>
      <View style={styles.inputWrapper}>
       <Text style={styles.flagIcon}>🇺🇸</Text>
       <TextInput
        style={[styles.input, styles.phoneInput]}
        value={phone}
        onChangeText={setPhone}
        placeholder="123-456-7890"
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
       <Text style={styles.label}>Country</Text>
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
       <Text style={styles.label}>Gender</Text>
       <View style={styles.inputWrapper}>
        <Picker
         selectedValue={gender}
         onValueChange={(itemValue) => setGender(itemValue)}
         style={styles.picker}
        >
         <Picker.Item label="Female" value="Female" />
         <Picker.Item label="Male" value="Male" />
         <Picker.Item label="Other" value="Other" />
        </Picker>
       </View>
      </View>
     </View>
    </View>

    {/* Save Button */}
    <View style={styles.buttonContainer}>
     <TouchableOpacity
      style={styles.saveButton}
      onPress={() => navigation.navigate('MainTabs')}
     >
      <LinearGradient
       colors={['#9B6FD8', '#7B4FAF', '#8B5FBF']}
       start={{ x: 0, y: 0 }}
       end={{ x: 1, y: 0 }}
       style={styles.saveButtonGradient}
      >
       <Text style={styles.saveButtonText}>Save Changes</Text>
      </LinearGradient>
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
  paddingHorizontal: 20,
  paddingTop: 10,
  paddingBottom: 10,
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
  marginBottom: 15,
 },
 profileImage: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: '#E8E4F3',
  justifyContent: 'center',
  alignItems: 'center',
 },
 profileInitials: {
  fontSize: 36,
  fontWeight: '600',
  color: '#6B5B95',
 },
 profileName: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#000',
 },
 formContainer: {
  paddingHorizontal: 20,
 },
 inputGroup: {
  marginBottom: 20,
 },
 label: {
  fontSize: 12,
  color: '#999',
  marginBottom: 8,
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
 bioWrapper: {
  minHeight: 100,
  alignItems: 'flex-start',
 },
 bioInput: {
  paddingTop: 0,
  minHeight: 80,
  textAlignVertical: 'top',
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
  marginTop: 20,
 },
 saveButton: {
  borderRadius: 12,
  overflow: 'hidden',
 },
 saveButtonGradient: {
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