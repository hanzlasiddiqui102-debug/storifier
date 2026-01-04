import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image, Animated, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function GeneratedStoryScreen({ navigation }) {
 // Mode State
 const [isEditing, setIsEditing] = useState(true);

 // Edit Form State
 const [title, setTitle] = useState('The Rise Of Sun');
 const [tags, setTags] = useState(['Tag', 'Tag', 'Tag']);
 const [newTag, setNewTag] = useState('');
 const [genre, setGenre] = useState('Fantasy');
 const [isGenreOpen, setIsGenreOpen] = useState(false); // Default closed

 // Scroll indicator state (for Preview Mode)
 const [contentLayout, setContentLayout] = useState({ height: 0, contentHeight: 0 });
 const scrollY = useRef(new Animated.Value(0)).current;

 // Calculate scroll bar size and position
 const indicatorHeight = contentLayout.contentHeight > contentLayout.height
  ? (contentLayout.height / contentLayout.contentHeight) * contentLayout.height
  : contentLayout.height;

 const indicatorTranslateY = scrollY.interpolate({
  inputRange: [0, Math.max(1, contentLayout.contentHeight - contentLayout.height)],
  outputRange: [0, contentLayout.height - indicatorHeight],
  extrapolate: 'clamp',
 });

 const handleAddTag = () => {
  if (newTag.trim()) {
   setTags([...tags, newTag.trim()]);
   setNewTag('');
  }
 };

 const removeTag = (index) => {
  const newTags = [...tags];
  newTags.splice(index, 1);
  setTags(newTags);
 };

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
      <Ionicons name="arrow-back" size={24} color="#000" />
     </TouchableOpacity>
     {/* Toggle Eye Icon */}
     <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
      <Ionicons name={isEditing ? "eye" : "create-outline"} size={24} color="#000" />
     </TouchableOpacity>
    </View>

    <View style={styles.contentContainer}>
     {/* Hero Image */}
     <View style={styles.imageCard}>
      <Image
       source={require('../assets/story_wolf.png')}
       style={StyleSheet.absoluteFill}
       resizeMode="cover"
      />
      {/* Fixed "Word Limit" Badge */}
      <View style={styles.wordLimitBadge}>
       <Text style={styles.wordLimitText}>2000 words</Text>
      </View>
      {!isEditing && (
       <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.imageOverlay}
       >
        <View style={styles.overlayContent}>
         <Text style={styles.cardTitle}>{title}</Text>
         <Text style={styles.cardGenre}>{genre}</Text>
        </View>
       </LinearGradient>
      )}
     </View>

     {isEditing ? (
      /* EDIT MODE UI */
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>

       {/* Title Section */}
       <View style={styles.inputSection}>
        <Text style={styles.label}>Title</Text>
        <View style={styles.inputContainer}>
         <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
         />
        </View>
       </View>

       {/* Tags Section */}
       <View style={styles.inputSection}>
        <Text style={styles.label}>Add Tags</Text>
        <View style={styles.inputContainer}>
         <TextInput
          style={styles.input}
          placeholder="Add New Tags"
          placeholderTextColor="#999"
          value={newTag}
          onChangeText={setNewTag}
          onSubmitEditing={handleAddTag}
         />
         <TouchableOpacity style={styles.inputIcon} onPress={handleAddTag}>
          <Ionicons name="add" size={20} color="#999" />
         </TouchableOpacity>
        </View>

        <View style={styles.tagsContainer}>
         {tags.map((tag, index) => (
          <TouchableOpacity key={index} onPress={() => removeTag(index)} style={index === 0 ? styles.tagProp : styles.tagOutline}>
           {index === 0 ? (
            <LinearGradient
             colors={['#D500F9', '#AA00FF']}
             style={styles.tagGradient}
             start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            >
             <Text style={styles.tagTextWhite}>{tag}</Text>
             <Ionicons name="close" size={14} color="#fff" style={{ marginLeft: 4 }} />
            </LinearGradient>
           ) : (
            <View style={styles.tagOutlineInner}>
             <Text style={styles.tagTextPurple}>{tag}</Text>
             <Ionicons name="close" size={14} color="#555" style={{ marginLeft: 4 }} />
            </View>
           )}
          </TouchableOpacity>
         ))}
        </View>
       </View>

       {/* Genre Section */}
       <View style={styles.inputSection}>
        <Text style={styles.label}>Select Genre</Text>
        <View style={styles.dropdownWrapper}>
         <TouchableOpacity style={styles.genreDropdown} onPress={() => setIsGenreOpen(!isGenreOpen)}>
          <Text style={styles.genreDropdownText}>{genre || "Pick an option"}</Text>
          <Ionicons name={isGenreOpen ? "chevron-down" : "chevron-up"} size={20} color="#7B1FA2" />
         </TouchableOpacity>

         {isGenreOpen && (
          <View style={styles.genreList}>
           {['Action', 'Thriller', 'Fantasy', 'Sci-Fi', 'Horror', 'Romance'].map((g, i) => (
            <TouchableOpacity key={i} style={styles.genreItem} onPress={() => { setGenre(g); setIsGenreOpen(false); }}>
             <Text style={styles.genreItemText}>{g}</Text>
            </TouchableOpacity>
           ))}
          </View>
         )}
        </View>
       </View>

      </ScrollView>
     ) : (
      /* PREVIEW MODE UI */
      <View style={styles.textScrollContainer}>
       <View style={styles.scrollContentWrapper}>
        <ScrollView
         showsVerticalScrollIndicator={false}
         contentContainerStyle={{ paddingRight: 20, paddingBottom: 20 }}
         onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
         )}
         scrollEventThrottle={16}
         onContentSizeChange={(w, h) => setContentLayout(prev => ({ ...prev, contentHeight: h }))}
         onLayout={(e) => {
          const height = e.nativeEvent.layout.height;
          setContentLayout(prev => ({ ...prev, height }));
         }}
        >
         <Text style={styles.storyText}>
          <Text style={styles.boldText}>Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.</Text> Nunc Ut Ligula Vel Ipsum Ullamcorper Malesuada. Nullam Non Purus Eget Mi Tincidunt Tincidunt.
          {"\n\n"}
          Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed Elementum Varius Risus, A Luctus Justo Congue In.
          {"\n\n"}
          Praesent Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu.
          {"\n\n"}
          Sed Elementum Varius Risus, A Luctus Justo Congue In. Praesent Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu.
          {"\n\n"}
          Praesent Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu.
          {"\n\n"}
          Praesent Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu.
         </Text>
        </ScrollView>
       </View>

       {/* Custom Scrollbar */}
       {contentLayout.contentHeight > contentLayout.height && (
        <View style={styles.customScrollbarTrack}>
         <Animated.View
          style={[
           styles.customScrollbarThumb,
           {
            height: indicatorHeight,
            transform: [{ translateY: indicatorTranslateY }]
           }
          ]}
         />
        </View>
       )}
      </View>

     )}

     {/* Footer Button - Always Visible */}
     <TouchableOpacity
      style={styles.buttonContainer}
      onPress={() => navigation.navigate('MainTabs')}
     >
      <LinearGradient
       colors={['#8E2DE2', '#4A00E0']}
       start={{ x: 0, y: 0 }}
       end={{ x: 1, y: 0 }}
       style={styles.button}
      >
       <Text style={styles.buttonText}>Publish</Text>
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
 container: {
  flex: 1,
  backgroundColor: '#fff',
  paddingTop: Platform.OS === 'android' ? 30 : 0,
 },
 header: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 20,
  paddingVertical: 15,
 },
 backButton: {
  padding: 4,
 },
 contentContainer: {
  flex: 1,
  paddingHorizontal: 24,
  paddingTop: 10,
 },
 imageCard: {
  width: '100%',
  height: 200,
  borderRadius: 24,
  overflow: 'hidden',
  marginBottom: 20,
  backgroundColor: '#f0f0f0',
  position: 'relative',
 },
 imageOverlay: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '50%',
  justifyContent: 'flex-end',
  padding: 20,
 },
 overlayContent: {},
 cardTitle: {
  fontSize: 26,
  fontWeight: 'bold',
  color: '#fff',
  marginBottom: 4,
 },
 cardGenre: {
  fontSize: 16,
  color: 'rgba(255,255,255,0.9)',
  fontWeight: '500',
 },
 inputSection: {
  marginBottom: 20,
 },
 label: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 10,
 },
 inputContainer: {
  backgroundColor: '#F5F5F5',
  borderRadius: 12,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 15,
  height: 50,
 },
 input: {
  flex: 1,
  fontSize: 15,
  color: '#333',
  height: '100%',
 },
 inputIcon: {
  padding: 5,
 },
 tagsContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: 15,
  gap: 10,
 },
 tagProp: {
  borderRadius: 20,
  overflow: 'hidden',
 },
 tagGradient: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 15,
  paddingVertical: 8,
 },
 tagOutline: {
  borderRadius: 20,
  borderWidth: 1,
  borderColor: '#E0E0E0',
 },
 tagOutlineInner: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 14,
  paddingVertical: 7,
 },
 tagTextWhite: {
  color: '#fff',
  fontWeight: '600',
  fontSize: 14,
 },
 tagTextPurple: {
  color: '#333',
  fontWeight: '600',
  fontSize: 14,
 },
 genreDropdown: {
  backgroundColor: '#F3E5F5',
  borderRadius: 12,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 15,
  height: 50,
 },
 genreDropdownText: {
  color: '#7B1FA2',
  fontWeight: '600',
  fontSize: 16,
 },
 genreList: {
  position: 'absolute',
  top: 55,
  left: 0,
  right: 0,
  backgroundColor: '#fff',
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#F0F0F0',
  paddingVertical: 5,
  zIndex: 1000,
  elevation: 5,
 },
 genreItem: {
  paddingVertical: 12,
  paddingHorizontal: 15,
 },
 genreItemText: {
  fontSize: 16,
  color: '#333',
  fontWeight: '500',
 },
 dropdownWrapper: {
  position: 'relative',
  zIndex: 1000,
 },
 wordLimitBadge: {
  position: 'absolute',
  top: 15,
  left: 15,
  backgroundColor: 'rgba(0,0,0,0.6)',
  borderRadius: 12,
  paddingHorizontal: 12,
  paddingVertical: 6,
  zIndex: 10,
 },
 wordLimitText: {
  color: '#fff',
  fontSize: 12,
  fontWeight: 'bold',
 },
 textScrollContainer: {
  flex: 1,
  flexDirection: 'row',
  marginBottom: 20,
 },
 scrollContentWrapper: {
  flex: 1,
  overflow: 'hidden',
 },
 storyText: {
  fontSize: 15,
  color: '#333',
  lineHeight: 24,
  fontWeight: '500',
 },
 boldText: {
  fontWeight: 'bold',
  color: '#000',
 },
 customScrollbarTrack: {
  width: 4,
  backgroundColor: '#E0E0E0',
  borderRadius: 2,
  marginLeft: 10,
  height: '100%',
  overflow: 'hidden',
 },
 customScrollbarThumb: {
  width: 4,
  backgroundColor: '#A020F0',
  borderRadius: 2,
 },
 buttonContainer: {
  width: '100%',
  borderRadius: 14,
  overflow: 'hidden',
  marginBottom: 20,
  elevation: 4,
  shadowColor: '#6200EA',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 5,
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
 }
});
