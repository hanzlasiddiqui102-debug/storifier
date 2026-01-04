import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Mock Data (reusing from HomeScreen for consistency)
const STORIES = [
 { id: '1', title: 'The Rise Of Sun', views: '25k', image: require('../assets/story_wolf.png'), author: 'Racheal Silk' },
 { id: '2', title: 'The Rise Of Sun', views: '18k', image: require('../assets/story_forest.png'), author: 'Racheal Silk' },
 { id: '3', title: 'The Rise Of Sun', views: '32k', image: require('../assets/story_wolf.png'), author: 'Racheal Silk' },
 { id: '4', title: 'The Rise Of Sun', views: '45k', image: require('../assets/story_forest.png'), author: 'Racheal Silk' },
 { id: '5', title: 'The Rise Of Sun', views: '12k', image: require('../assets/story_wolf.png'), author: 'Racheal Silk' },
 { id: '6', title: 'The Rise Of Sun', views: '89k', image: require('../assets/story_forest.png'), author: 'Racheal Silk' },
];

const CATEGORY_MAP = {
 pop: [STORIES[0], STORIES[1], STORIES[2], STORIES[3], STORIES[4], STORIES[5]],
 fic: [STORIES[3], STORIES[4], STORIES[1]],
 mys: [STORIES[2], STORIES[0], STORIES[4]],
 thr: [STORIES[1], STORIES[3], STORIES[0]],
 adv: [STORIES[4], STORIES[2], STORIES[3]],
 sci: [STORIES[5], STORIES[0], STORIES[2]],
};

const CATEGORIES = [
 { id: 'pop', title: 'Popular Stories', data: CATEGORY_MAP.pop },
 { id: 'fic', title: 'Fiction', data: CATEGORY_MAP.fic },
 { id: 'mys', title: 'Mystery', data: CATEGORY_MAP.mys },
 { id: 'thr', title: 'Thriller', data: CATEGORY_MAP.thr },
 { id: 'adv', title: 'Adventure', data: CATEGORY_MAP.adv },
 { id: 'sci', title: 'Sci-Fi', data: CATEGORY_MAP.sci },
];

const StoryCard = ({ item, navigation }) => (
 <TouchableOpacity
  style={styles.cardContainer}
  activeOpacity={0.9}
  onPress={() => navigation.navigate('StoryDetails')}
 >
  <Image source={item.image} style={styles.cardImage} resizeMode="cover" />

  {/* Views Badge */}
  <View style={styles.viewsBadge}>
   <Text style={styles.viewsText}>{item.views}</Text>
   <Ionicons name="eye" size={10} color="#fff" style={{ marginLeft: 2 }} />
  </View>

  {/* Title Overlay */}
  <LinearGradient
   colors={['transparent', 'rgba(0,0,0,0.85)']}
   style={styles.cardOverlay}
  >
   <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
   <Text style={styles.cardSubtitle} numberOfLines={2}>This is a nature lover, who protect the forests from........</Text>
   <Text style={styles.cardAuthor}>{item.author}</Text>
  </LinearGradient>
 </TouchableOpacity>
);

export default function AllStoriesScreen({ navigation }) {
 const renderSection = (section) => (
  <View key={section.id} style={styles.sectionContainer}>
   <Text style={styles.sectionTitle}>{section.title}</Text>
   <View style={styles.storiesGrid}>
    {section.data.map((item) => (
     <StoryCard key={item.id} item={item} navigation={navigation} />
    ))}
   </View>
  </View>
 );

 return (
  <SafeAreaView style={styles.safeArea}>
   <StatusBar style="dark" />

   {/* Header */}
   <View style={styles.header}>
    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
     <Ionicons name="arrow-back" size={24} color="#000" />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>All Stories</Text>
    <View style={{ width: 40 }} /> {/* Spacer for centering */}
   </View>

   <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
    {CATEGORIES.map(renderSection)}
    <View style={{ height: 40 }} />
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
  height: 60,
  marginTop: Platform.OS === 'android' ? 30 : 0,
 },
 backButton: {
  padding: 5,
 },
 headerTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#000',
 },
 scrollContent: {
  paddingBottom: 20,
 },
 sectionContainer: {
  marginTop: 20,
 },
 sectionTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginLeft: 20,
  marginBottom: 15,
 },
 storiesGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  paddingHorizontal: 15,
  justifyContent: 'space-between',
 },
 cardContainer: {
  width: (width - 60) / 3, // 3 columns
  height: 160,
  borderRadius: 16,
  overflow: 'hidden',
  backgroundColor: '#f5f5f5',
  marginBottom: 15,
  position: 'relative',
 },
 cardImage: {
  width: '100%',
  height: '100%',
 },
 viewsBadge: {
  position: 'absolute',
  top: 8,
  right: 8,
  backgroundColor: 'rgba(0,0,0,0.5)',
  borderRadius: 10,
  paddingHorizontal: 6,
  paddingVertical: 3,
  flexDirection: 'row',
  alignItems: 'center',
  zIndex: 10,
 },
 viewsText: {
  color: '#fff',
  fontSize: 9,
  fontWeight: 'bold',
 },
 cardOverlay: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '80%',
  justifyContent: 'flex-end',
  padding: 8,
 },
 cardTitle: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 11,
  marginBottom: 2,
 },
 cardSubtitle: {
  color: 'rgba(255,255,255,0.8)',
  fontSize: 7,
  lineHeight: 9,
  marginBottom: 4,
 },
 cardAuthor: {
  color: '#EA80FC',
  fontSize: 8,
  fontWeight: 'bold',
 },
});
