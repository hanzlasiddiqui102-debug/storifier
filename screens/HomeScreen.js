import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Mock Data
const STORIES = [
     { id: '1', title: 'The Rise Of Sun', views: '25k', image: require('../assets/story_wolf.png') },
     { id: '2', title: 'The Rise Of Sun', views: '18k', image: require('../assets/story_forest.png') },
     { id: '3', title: 'The Rise Of Sun', views: '32k', image: require('../assets/story_wolf.png') },
     { id: '4', title: 'The Rise Of Sun', views: '45k', image: require('../assets/story_forest.png') },
     { id: '5', title: 'The Rise Of Sun', views: '12k', image: require('../assets/story_wolf.png') },
];

const CATEGORY_DATA = {
     pop: [STORIES[0], STORIES[1], STORIES[2]],
     fic: [STORIES[3], STORIES[4], STORIES[1]],
     mys: [STORIES[2], STORIES[0], STORIES[4]],
     thr: [STORIES[1], STORIES[3], STORIES[0]],
     adv: [STORIES[4], STORIES[2], STORIES[3]],
};

const CATEGORIES = [
     { id: 'pop', title: 'Popular Stories', data: CATEGORY_DATA.pop },
     { id: 'fic', title: 'Fiction', data: CATEGORY_DATA.fic },
     { id: 'mys', title: 'Mystery', data: CATEGORY_DATA.mys },
     { id: 'thr', title: 'Thriller', data: CATEGORY_DATA.thr },
     { id: 'adv', title: 'Adventure', data: CATEGORY_DATA.adv },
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
               <Text style={styles.viewsText}>{item.views} views</Text>
               <Ionicons name="eye" size={12} color="#fff" style={{ marginLeft: 4 }} />
          </View>

          {/* Title Overlay */}
          <LinearGradient
               colors={['transparent', 'rgba(0,0,0,0.9)']}
               style={styles.cardOverlay}
          >
               <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
               <Text style={styles.cardSubtitle} numberOfLines={2}>This is a nature lover, who protect the forests from........</Text>
               <Text style={styles.cardAuthor}>Racheal Silk</Text>
          </LinearGradient>
     </TouchableOpacity>
);

export default function HomeScreen({ navigation }) {
     const renderSection = (section) => (
          <View key={section.id} style={styles.sectionContainer}>
               <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>{section.title}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('AllStories')}>
                         <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
               </View>
               <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20 }}
               >
                    {section.data.map((item) => (
                         <View key={item.id} style={{ marginRight: 15 }}>
                              <StoryCard item={item} navigation={navigation} />
                         </View>
                    ))}
               </ScrollView>
          </View>
     );

     return (
          <View style={styles.mainContainer}>
               <StatusBar style="dark" />
               <SafeAreaView style={styles.safeArea}>
                    {/* Fixed Header */}
                    <View style={styles.header}>
                         <View>
                              <Text style={styles.greetingName}>Mike,</Text>
                              <Text style={styles.greetingText}>Welcome Back</Text>
                         </View>
                         <TouchableOpacity
                              style={styles.searchButton}
                              onPress={() => navigation.navigate('Search')}
                         >
                              <Ionicons name="search" size={24} color="#000" />
                         </TouchableOpacity>
                    </View>

                    <ScrollView
                         showsVerticalScrollIndicator={false}
                         style={styles.mainScrollView}
                         contentContainerStyle={styles.scrollContent}
                    >

                         {/* Categories Sections */}
                         {CATEGORIES.map(renderSection)}

                         {/* Bottom Spacer for Tab Bar */}
                         <View style={{ height: 120 }} />
                    </ScrollView>
               </SafeAreaView>
          </View>
     );
}

const styles = StyleSheet.create({
     mainContainer: {
          flex: 1,
          backgroundColor: '#fff',
     },
     safeArea: {
          flex: 1,
          backgroundColor: '#fff',
     },
     mainScrollView: {
          flex: 1,
     },
     scrollContent: {
          paddingTop: 10,
          paddingBottom: 20,
          flexGrow: 1,
     },
     header: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingTop: Platform.OS === 'android' ? 40 : 10,
          paddingBottom: 15,
          backgroundColor: '#fff',
          zIndex: 100,
     },
     greetingName: {
          fontSize: 28,
          fontWeight: 'bold',
          color: '#D500F9',
     },
     greetingText: {
          fontSize: 28,
          fontWeight: 'bold',
          color: '#000',
     },
     searchButton: {
          padding: 8,
     },
     sectionContainer: {
          marginBottom: 30,
     },
     sectionHeader: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
          marginBottom: 15,
     },
     sectionTitle: {
          fontSize: 20,
          fontWeight: 'bold',
          color: '#000',
     },
     seeAllText: {
          fontSize: 14,
          color: '#D500F9',
          fontWeight: '600',
     },
     cardContainer: {
          width: 150,
          height: 220,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: '#f5f5f5',
          elevation: 5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
     },
     cardImage: {
          width: '100%',
          height: '100%',
     },
     viewsBadge: {
          position: 'absolute',
          top: 12,
          right: 12,
          backgroundColor: 'rgba(0,0,0,0.5)',
          borderRadius: 15,
          paddingHorizontal: 10,
          paddingVertical: 5,
          flexDirection: 'row',
          alignItems: 'center',
          zIndex: 10,
     },
     viewsText: {
          color: '#fff',
          fontSize: 11,
          fontWeight: 'bold',
     },
     cardOverlay: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '70%',
          justifyContent: 'flex-end',
          padding: 15,
     },
     cardTitle: {
          color: '#fff',
          fontWeight: 'bold',
          fontSize: 16,
          marginBottom: 4,
     },
     cardSubtitle: {
          color: 'rgba(255,255,255,0.85)',
          fontSize: 11,
          lineHeight: 14,
          marginBottom: 6,
     },
     cardAuthor: {
          color: '#EA80FC',
          fontSize: 12,
          fontWeight: 'bold',
     },
});
