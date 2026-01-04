import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image, FlatList } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const STORIES = [
 { id: '1', title: 'The Rise Of Sun', views: '25k', image: 'https://m.media-amazon.com/images/M/MV5BMDk4MTdhYzEtODk4MC00ZDBmLWFiY2UtM2JmZDA1Y2MwZmVhXkEyXkFqcGc@._V1_.jpg' },
 { id: '2', title: 'The Rise Of Sun', views: '25k', image: 'https://m.media-amazon.com/images/M/MV5BMzM3NzgxMjM5NF5BMl5BanBnXkFtZTgwNjYzMDY3NjM@._V1_.jpg' },
 { id: '3', title: 'The Rise Of Sun', views: '25k', image: 'https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtYTJmNjg3Nzk5MzRiXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg' },
 { id: '4', title: 'The Rise Of Sun', views: '25k', image: 'https://m.media-amazon.com/images/M/MV5BYTExZTBlYWUtZTE2Ni00NzM2LTllZWMtZTMzZWJmZWMzMjNhXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg' },
 { id: '5', title: 'The Rise Of Sun', views: '25k', image: 'https://m.media-amazon.com/images/M/MV5BNDJkYzY3MzMtMDU5ZC00NDU4LTg1N2ItYmQ3Njc5ZWRiNjM3XkEyXkFqcGdeQXVyMTA3MDk2NDg2._V1_.jpg' },
 { id: '6', title: 'The Rise Of Sun', views: '25k', image: 'https://m.media-amazon.com/images/M/MV5BYzA2Nzk5M2EtNWY4Yi00ZTU4LThkZTQtNWU5ZTEyNjliYTgxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
];

export default function ProfileScreen({ navigation }) {
 const renderStoryItem = ({ item }) => (
  <TouchableOpacity
   style={styles.storyCard}
   onPress={() => navigation.navigate('StoryDetails')}
  >
   <View style={styles.imageContainer}>
    <Image source={{ uri: item.image }} style={styles.storyImage} />

    {/* Views Badge */}
    <View style={styles.viewBadge}>
     <Text style={styles.viewCount}>{item.views}</Text>
     <Ionicons name="eye" size={10} color="#fff" style={{ marginLeft: 2 }} />
    </View>

    {/* Title Overlay */}
    <LinearGradient
     colors={['transparent', 'rgba(0,0,0,0.85)']}
     style={styles.cardOverlay}
    >
     <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
     <Text style={styles.cardSubtitle} numberOfLines={2}>This is a nature lover, who protect the forests from........</Text>
     <Text style={styles.cardAuthor}>Racheal Silk</Text>
    </LinearGradient>
   </View>
  </TouchableOpacity>
 );

 return (
  <SafeAreaView style={styles.safeArea}>
   <View style={styles.mainContainer}>
    <StatusBar style="dark" />

    {/* Header Navigation */}
    <View style={styles.navHeader}>
     <TouchableOpacity
      style={styles.headerBtn}
      onPress={() => navigation.navigate('MainTabs')}
     >
      <Ionicons name="arrow-back" size={24} color="#000" />
     </TouchableOpacity>
     <TouchableOpacity style={styles.headerBtn}>
      <Ionicons name="ellipsis-vertical" size={24} color="#000" />
     </TouchableOpacity>
    </View>

    {/* Profile Info */}
    <View style={styles.profileHeader}>
     <View style={styles.avatarWrapper}>
      <LinearGradient
       colors={['#D500F9', '#AA00FF']}
       style={styles.avatarBorder}
      >
       <Image
        source={{ uri: 'https://img.freepik.com/premium-photo/portrait-beautiful-modern-woman-studio_23-2149124449.jpg' }}
        style={styles.avatar}
       />
      </LinearGradient>
     </View>
     <Text style={styles.userName}>Julia Macavoy</Text>
     <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
      <Text style={styles.editProfileLink}>Edit Profile</Text>
     </TouchableOpacity>
    </View>

    {/* Stats Section */}
    <View style={styles.statsContainer}>
     <View style={styles.statRow}>
      <Text style={styles.statLabel}>Total Earnings</Text>
      <View style={styles.statValueRow}>
       <Text style={styles.statValue}>$256</Text>
       <TouchableOpacity onPress={() => navigation.navigate('Withdraw')}>
        <Ionicons name="arrow-forward" size={20} color="#AA00FF" style={styles.arrowIcon} />
       </TouchableOpacity>
      </View>
     </View>

     <View style={styles.statRow}>
      <Text style={styles.statLabel}>Total Stories</Text>
      <Text style={styles.statValue}>6</Text>
     </View>
    </View>

    {/* Stories Section Header Only */}
    <View style={styles.storiesContainer}>
     <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>All Stories</Text>
      <TouchableOpacity onPress={() => navigation.navigate('AllStories')}>
       <Text style={styles.seeAllLink}>See All</Text>
      </TouchableOpacity>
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
 navHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 20,
  marginTop: Platform.OS === 'android' ? 10 : 0,
  height: 50,
 },
 headerBtn: {
  padding: 5,
 },
 profileHeader: {
  alignItems: 'center',
  marginTop: 10,
 },
 avatarWrapper: {
  marginBottom: 15,
 },
 avatarBorder: {
  width: 110,
  height: 110,
  borderRadius: 55,
  padding: 3,
  justifyContent: 'center',
  alignItems: 'center',
 },
 avatar: {
  width: 104,
  height: 104,
  borderRadius: 52,
  backgroundColor: '#eee',
 },
 userName: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 5,
 },
 editProfileLink: {
  fontSize: 16,
  color: '#AA00FF',
  fontWeight: '500',
 },
 statsContainer: {
  marginTop: 30,
  paddingHorizontal: 25,
 },
 statRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 20,
 },
 statLabel: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
 },
 statValueRow: {
  flexDirection: 'row',
  alignItems: 'center',
 },
 statValue: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#666',
 },
 arrowIcon: {
  marginLeft: 10,
 },
 storiesContainer: {
  flex: 1,
  marginTop: 20,
  paddingHorizontal: 20,
 },
 sectionHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 20,
 },
 sectionTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
 },
 seeAllLink: {
  fontSize: 14,
  color: '#AA00FF',
  fontWeight: '600',
 },
 listContent: {
  paddingBottom: 20,
 },
 columnWrapper: {
  justifyContent: 'space-between',
  marginBottom: 15,
 },
 storyCard: {
  width: (width - 60) / 3,
  borderRadius: 15,
  overflow: 'hidden',
 },
 imageContainer: {
  width: '100%',
  height: 150,
  borderRadius: 15,
  overflow: 'hidden',
  position: 'relative',
  backgroundColor: '#f0f0f0',
 },
 storyImage: {
  width: '100%',
  height: '100%',
 },
 viewBadge: {
  position: 'absolute',
  top: 5,
  right: 5,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'rgba(0,0,0,0.5)',
  paddingHorizontal: 6,
  paddingVertical: 3,
  borderRadius: 10,
  zIndex: 10,
 },
 viewCount: {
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
