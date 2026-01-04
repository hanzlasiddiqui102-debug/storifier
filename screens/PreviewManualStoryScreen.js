import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const STORY_TEXT = `Lorem Ipsum Dolor Sit Amet, Consectetur 
Adipiscing Elit. Nunc Ut Ligula Vel Ipsum 
Ullamcorper Malesuada. Nullam Non Purus Eget Mi 
Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel 
Varius Tellus. Quisque Interdum Bibendum Arcu, 
Non Consequat Nisi Porta Eu. Sed Elementum Varius 
Risus, A Luctus Justo Congue In. Praesent Congue 
Justo Nullum Non Purus Eget Mi Tincidunt Tincidunt. 
Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque 
Interdum Bibendum Arcu, Non Consequat Nisi Porta 
Eu. Sed Elementum Varius Risus, A Luctus Justo 
Congue In. Praesent Congue JustoNullum Non 
Purus Eget Mi Tincidunt Tincidunt. Vivamus Eu 
Aliquet Ex, Vel Varius Tellus. Quisque Interdum 
Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed 
Elementum Varius Risus, A Luctus Justo Congue In. 
Praesent Congue Justoget Mi Tincidunt Tincidunt. 
Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque 
Interdum Bibendum Arcu, Non Consequat Nisi Porta 
Eu. Sed Elementum Varius Risus, A Luctus Justo 
Congue In. Praesent Congue JustoNullum Non 
Purus Eget Mi Tincidunt Tincidunt. Vivamus Eu 
Aliquet Ex, Vel Varius Tellus. Quisque Interdum 
Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed 
Elementum Varius Risus, A Luctus Justo Congue In. 
Praesent Congue Justo.`;

export default function PreviewManualStoryScreen({ navigation }) {
 const scrollY = useRef(new Animated.Value(0)).current;
 const [containerHeight, setContainerHeight] = useState(0);
 const [contentHeight, setContentHeight] = useState(0);

 const scrollIndicatorSize = containerHeight > 0 && contentHeight > 0
  ? (containerHeight * containerHeight) / contentHeight
  : 0;

 const scrollIndicatorPosition = Animated.multiply(
  scrollY,
  containerHeight / contentHeight
 ).interpolate({
  inputRange: [0, containerHeight - scrollIndicatorSize],
  outputRange: [0, containerHeight - scrollIndicatorSize],
  extrapolate: 'clamp',
 });

 return (
  <View style={styles.container}>
   <StatusBar style="light" />

   {/* Hero Header */}
   <View style={styles.heroContainer}>
    <Image
     source={require('../assets/story_wolf.png')}
     style={styles.heroImage}
    />
    <LinearGradient
     colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.6)']}
     style={styles.heroOverlay}
    />

    <SafeAreaView style={styles.heroSafeArea}>
     <View style={styles.headerTop}>
      <TouchableOpacity
       style={styles.backButton}
       onPress={() => navigation.goBack()}
      >
       <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>
     </View>

     <View style={styles.titleContainer}>
      <Text style={styles.storyTitle}>The Rise Of Sun</Text>
      <Text style={styles.storyGenre}>Fiction</Text>
     </View>
    </SafeAreaView>
   </View>

   {/* Content Area */}
   <View style={styles.contentWrapper}>
    <View
     style={styles.scrollAreaContainer}
     onLayout={(e) => setContainerHeight(e.nativeEvent.layout.height)}
    >
     <Animated.ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      onScroll={Animated.event(
       [{ nativeEvent: { contentOffset: { y: scrollY } } }],
       { useNativeDriver: false }
      )}
      onContentSizeChange={(w, h) => setContentHeight(h)}
      scrollEventThrottle={16}
     >
      <View style={styles.textContainer}>
       <Text style={styles.storyText}>
        <Text style={styles.dropCap}>{STORY_TEXT.charAt(0)}</Text>
        {STORY_TEXT.slice(1)}
       </Text>
      </View>
     </Animated.ScrollView>

     {/* Custom Scrollbar */}
     <View style={styles.scrollbarTrack}>
      <Animated.View
       style={[
        styles.scrollbarThumb,
        {
         height: scrollIndicatorSize,
         transform: [{ translateY: scrollIndicatorPosition }]
        }
       ]}
      />
     </View>
    </View>

    {/* Publish Button */}
    <TouchableOpacity
     style={styles.publishBtnContainer}
     onPress={() => navigation.navigate('GeneratedStory')}
    >
     <LinearGradient
      colors={['#8E2DE2', '#4A00E0']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.publishBtn}
     >
      <Text style={styles.publishBtnText}>Publish</Text>
     </LinearGradient>
    </TouchableOpacity>
   </View>
  </View>
 );
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#000',
 },
 heroContainer: {
  height: height * 0.45,
  width: '100%',
 },
 heroImage: {
  width: '100%',
  height: '100%',
 },
 heroOverlay: {
  ...StyleSheet.absoluteFillObject,
 },
 heroSafeArea: {
  ...StyleSheet.absoluteFillObject,
  paddingHorizontal: 20,
 },
 headerTop: {
  height: 50,
  justifyContent: 'center',
  marginTop: Platform.OS === 'android' ? 30 : 0,
 },
 backButton: {
  width: 40,
  height: 40,
  justifyContent: 'center',
 },
 titleContainer: {
  flex: 1,
  justifyContent: 'flex-start',
  paddingTop: 10,
 },
 storyTitle: {
  fontSize: 32,
  fontWeight: 'bold',
  color: '#fff',
  letterSpacing: 0.5,
 },
 storyGenre: {
  fontSize: 18,
  color: 'rgba(255,255,255,0.8)',
  marginTop: 4,
 },
 contentWrapper: {
  flex: 1,
  backgroundColor: '#fff',
  marginTop: -50,
  borderTopLeftRadius: 35,
  borderTopRightRadius: 35,
  paddingTop: 40,
  paddingHorizontal: 15,
 },
 scrollAreaContainer: {
  flex: 1,
  flexDirection: 'row',
 },
 scrollContent: {
  paddingBottom: 40,
 },
 textContainer: {
  paddingHorizontal: 15,
 },
 storyText: {
  fontSize: 18,
  lineHeight: 30,
  color: '#444',
  textAlign: 'left',
  fontWeight: '400',
 },
 dropCap: {
  fontSize: 48,
  fontWeight: 'bold',
  color: '#333',
  lineHeight: 52,
 },
 scrollbarTrack: {
  width: 6,
  height: '100%',
  backgroundColor: '#F0F0F0',
  borderRadius: 3,
  marginLeft: 10,
  marginRight: 5,
 },
 scrollbarThumb: {
  width: 6,
  backgroundColor: '#AA00FF',
  borderRadius: 3,
  shadowColor: '#AA00FF',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.5,
  shadowRadius: 5,
 },
 publishBtnContainer: {
  marginTop: 20,
  marginBottom: 20,
  borderRadius: 14,
  overflow: 'hidden',
 },
 publishBtn: {
  height: 56,
  justifyContent: 'center',
  alignItems: 'center',
 },
 publishBtnText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
 },
});
