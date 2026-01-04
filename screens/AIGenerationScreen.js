import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image, TextInput, ScrollView, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AIGenerationScreen({ navigation }) {
 const [mode, setMode] = useState('alt'); // 'manual' or 'alt' (AI)
 const [isGenerating, setIsGenerating] = useState(false);
 const [genre, setGenre] = useState('Pick an option');
 const [isGenreOpen, setIsGenreOpen] = useState(false);
 const [prompt, setPrompt] = useState('');
 const [title, setTitle] = useState('');
 const [wordLimit, setWordLimit] = useState('2000');

 const genres = ['Action', 'Thriller', 'Fantasy'];

 const handleGenerate = () => {
  setIsGenerating(true);
  // In a real app, logic to call AI API would go here
 };

 const handleCancel = () => {
  setIsGenerating(false);
 };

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
      <Ionicons name="arrow-back" size={24} color="#000" />
     </TouchableOpacity>
    </View>

    {/* Toggle Switch */}
    <View style={styles.toggleRow}>
     <View style={styles.toggleBackground}>
      <TouchableOpacity
       style={[styles.toggleButton, mode === 'manual' && styles.activeToggle]}
       onPress={() => setMode('manual')}
      >
       <Text style={[styles.toggleText, mode === 'manual' ? styles.activeToggleText : styles.inactiveToggleText]}>
        Manual
       </Text>
      </TouchableOpacity>

      <TouchableOpacity
       style={[styles.toggleButton, mode === 'alt' && styles.activeToggleWrapper]}
       onPress={() => setMode('alt')}
      >
       {mode === 'alt' ? (
        <LinearGradient
         colors={['#8E2DE2', '#4A00E0']}
         start={{ x: 0, y: 0 }}
         end={{ x: 1, y: 0 }}
         style={styles.activeToggleGradient}
        >
         <Text style={styles.activeToggleText}>Generate with AI</Text>
        </LinearGradient>
       ) : (
        <Text style={styles.inactiveToggleText}>Generate with AI</Text>
       )}
      </TouchableOpacity>
     </View>
    </View>

    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
     {/* Text Prompt Section */}
     <View style={styles.inputSection}>
      <Text style={styles.inputLabel}>Text Prompt</Text>
      <View style={styles.promptInputContainer}>
       <TextInput
        style={styles.promptInput}
        placeholder="Type something..."
        placeholderTextColor="#999"
        multiline
        value={prompt}
        onChangeText={setPrompt}
       />
       <MaterialCommunityIcons name="auto-fix" size={20} color="#AA00FF" style={styles.promptIcon} />
      </View>
      <Text style={styles.inputHint}>Describe what you want to generate through AI</Text>
     </View>

     {/* Add Title Section */}
     <View style={styles.inputSection}>
      <TextInput
       style={styles.singleLineInput}
       placeholder="Add Title"
       placeholderTextColor="#999"
       value={title}
       onChangeText={setTitle}
      />
     </View>

     {/* Add Cover Section */}
     <View style={styles.rowSection}>
      <Text style={styles.inputLabel}>Add Cover</Text>
      <TouchableOpacity style={styles.chooseImageButton}>
       <Text style={styles.chooseImageText}>choose image</Text>
      </TouchableOpacity>
     </View>

     {/* Select Genre Section */}
     <View style={styles.rowSection}>
      <Text style={styles.inputLabel}>Select Genre</Text>
      <View style={styles.genreDropdownContainer}>
       <TouchableOpacity
        style={styles.dropdownHeader}
        onPress={() => setIsGenreOpen(!isGenreOpen)}
       >
        <Text style={styles.dropdownHeaderText}>{genre}</Text>
        <Ionicons name={isGenreOpen ? "chevron-up" : "chevron-down"} size={20} color="#AA00FF" />
       </TouchableOpacity>

       {isGenreOpen && (
        <View style={styles.dropdownList}>
         {genres.map((g) => (
          <TouchableOpacity
           key={g}
           style={styles.dropdownItem}
           onPress={() => {
            setGenre(g);
            setIsGenreOpen(false);
           }}
          >
           <Text style={styles.dropdownItemText}>{g}</Text>
          </TouchableOpacity>
         ))}
        </View>
       )}
      </View>
     </View>

     {/* Word Limit Section */}
     <View style={styles.rowSection}>
      <Text style={styles.inputLabel}>Word Limit</Text>
      <View style={styles.wordLimitContainer}>
       <TextInput
        style={styles.wordLimitInput}
        value={wordLimit}
        onChangeText={setWordLimit}
        keyboardType="numeric"
       />
      </View>
     </View>

     {/* Generate Button */}
     <TouchableOpacity
      style={styles.generateButtonContainer}
      onPress={() => navigation.navigate('PreviewManualStory')}
     >
      <LinearGradient
       colors={['#8E2DE2', '#4A00E0']}
       start={{ x: 0, y: 0 }}
       end={{ x: 1, y: 0 }}
       style={styles.generateButton}
      >
       <Text style={styles.generateButtonText}>Generate</Text>
       <MaterialCommunityIcons name="auto-fix" size={24} color="#fff" style={styles.btnIcon} />
      </LinearGradient>
     </TouchableOpacity>
    </ScrollView>

    {/* Modal-style overlay for Generation Progress */}
    {isGenerating && (
     <View style={styles.overlay}>
      <View style={styles.statusCard}>
       <TouchableOpacity style={styles.closeIcon} onPress={handleCancel}>
        <Ionicons name="close" size={24} color="#D1C4E9" />
       </TouchableOpacity>

       <View style={styles.cardInner}>
        <Image
         source={{ uri: 'https://img.freepik.com/free-vector/ai-technology-concept-illustration_114360-10141.jpg' }}
         style={styles.illustration}
         resizeMode="contain"
        />

        <Text style={styles.statusTitle}>Almost There!</Text>
        <Text style={styles.statusSubtitle}>AI Is Generating Content</Text>

        <TouchableOpacity style={styles.cancelBtnContainer} onPress={handleCancel}>
         <LinearGradient
          colors={['#8E2DE2', '#4A00E0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.cancelBtn}
         >
          <Text style={styles.cancelBtnText}>Cancel</Text>
         </LinearGradient>
        </TouchableOpacity>
       </View>
      </View>
     </View>
    )}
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
  height: 50,
  justifyContent: 'center',
  paddingHorizontal: 20,
  marginBottom: 5,
 },
 backButton: {
  padding: 5,
 },
 toggleRow: {
  alignItems: 'center',
  marginBottom: 20,
 },
 toggleBackground: {
  flexDirection: 'row',
  backgroundColor: '#fff',
  borderRadius: 30,
  borderWidth: 1,
  borderColor: '#E1BEE7',
  width: width * 0.85,
  height: 54,
  overflow: 'hidden',
 },
 toggleButton: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
 },
 activeToggleWrapper: {
  padding: 0,
 },
 activeToggleGradient: {
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 30,
 },
 activeToggle: {
  backgroundColor: '#8E2DE2',
  borderRadius: 30,
 },
 toggleText: {
  fontSize: 14,
  fontWeight: 'bold',
 },
 activeToggleText: {
  color: '#fff',
  fontWeight: 'bold',
 },
 inactiveToggleText: {
  color: '#9C27B0',
 },
 scrollContent: {
  paddingHorizontal: 20,
  paddingBottom: 40,
 },
 inputSection: {
  marginBottom: 20,
 },
 inputLabel: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 15,
 },
 promptInputContainer: {
  borderWidth: 1,
  borderColor: '#E0E0E0',
  borderRadius: 12,
  padding: 15,
  backgroundColor: '#FAFAFA',
  minHeight: 120,
  position: 'relative',
 },
 promptInput: {
  fontSize: 16,
  color: '#333',
  textAlignVertical: 'top',
  paddingRight: 30,
 },
 promptIcon: {
  position: 'absolute',
  top: 15,
  right: 15,
 },
 inputHint: {
  fontSize: 12,
  color: '#666',
  marginTop: 8,
 },
 singleLineInput: {
  borderWidth: 1,
  borderColor: '#E0E0E0',
  borderRadius: 12,
  padding: 15,
  backgroundColor: '#FAFAFA',
  fontSize: 16,
  color: '#333',
 },
 rowSection: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 25,
 },
 chooseImageButton: {
  borderWidth: 1,
  borderColor: '#D1C4E9',
  borderRadius: 10,
  paddingVertical: 10,
  paddingHorizontal: 20,
  backgroundColor: '#F3E5F5',
 },
 chooseImageText: {
  color: '#673AB7',
  fontWeight: '600',
  fontSize: 16,
 },
 genreDropdownContainer: {
  width: width * 0.45,
  position: 'relative',
 },
 dropdownHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#E1BEE7',
  borderRadius: 10,
  paddingVertical: 10,
  paddingHorizontal: 15,
  backgroundColor: '#F3E5F5',
 },
 dropdownHeaderText: {
  color: '#673AB7',
  fontSize: 16,
  fontWeight: '500',
 },
 dropdownList: {
  position: 'absolute',
  top: 50,
  left: 0,
  right: 0,
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#E1BEE7',
  borderRadius: 10,
  zIndex: 1000,
  elevation: 5,
 },
 dropdownItem: {
  padding: 12,
  borderBottomWidth: 1,
  borderBottomColor: '#F5F5F5',
 },
 dropdownItemText: {
  fontSize: 16,
  color: '#333',
 },
 wordLimitContainer: {
  backgroundColor: '#F3E5F5',
  borderRadius: 10,
  paddingHorizontal: 20,
  paddingVertical: 10,
  width: 80,
  alignItems: 'center',
 },
 wordLimitInput: {
  fontSize: 16,
  color: '#673AB7',
  fontWeight: 'bold',
 },
 generateButtonContainer: {
  marginTop: 10,
  borderRadius: 14,
  overflow: 'hidden',
  elevation: 4,
  shadowColor: '#6200EA',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 5,
 },
 generateButton: {
  height: 56,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
 },
 generateButtonText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
 },
 btnIcon: {
  marginLeft: 10,
 },
 overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(255,255,255,0.7)',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 2000,
 },
 statusCard: {
  width: width * 0.85,
  backgroundColor: '#fff',
  borderRadius: 20,
  borderWidth: 1,
  borderColor: '#E1BEE7',
  padding: 20,
  elevation: 10,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.2,
  shadowRadius: 10,
  position: 'relative',
 },
 closeIcon: {
  position: 'absolute',
  top: 15,
  right: 15,
  zIndex: 1,
 },
 cardInner: {
  alignItems: 'center',
  paddingVertical: 10,
 },
 illustration: {
  width: width * 0.45,
  height: width * 0.45,
  marginBottom: 20,
 },
 statusTitle: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 8,
 },
 statusSubtitle: {
  fontSize: 16,
  color: '#555',
  fontWeight: '500',
  marginBottom: 30,
 },
 cancelBtnContainer: {
  width: '100%',
  borderRadius: 14,
  overflow: 'hidden',
 },
 cancelBtn: {
  width: '100%',
  height: 52,
  justifyContent: 'center',
  alignItems: 'center',
 },
 cancelBtnText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
 }
});
