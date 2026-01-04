import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Dimensions, Image, Animated, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

const STORY_TEXT = `Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ut Ligula Vel Ipsum Ullamcorper Malesuada. Nullam Non Purus Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed Elementum Varius Risus, A Luctus Justo Congue In. Praesent Congue Justo Nullum Non Purus Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed Elementum Varius Risus, A Luctus Justo Congue In. Praesent Congue JustoNullum Non Purus Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed Elementum Varius Risus, A Luctus Justo Congue In. Praesent Congue Justoget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed Elementum Varius Risus, A Luctus Justo Congue In. Praesent Congue JustoNullum Non Purus Eget Mi Tincidunt Tincidunt. Vivamus Eu Aliquet Ex, Vel Varius Tellus. Quisque Interdum Bibendum Arcu, Non Consequat Nisi Porta Eu. Sed Elementum Varius Risus, A Luctus Justo Congue In. Praesent Congue Justo.`;

export default function StoryDetailsScreen({ navigation }) {
  const scrollY = useRef(new Animated.Value(0)).current;
  const [containerHeight, setContainerHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);

  // Animations based on scrolling
  const heroHeightAnim = scrollY.interpolate({
    inputRange: [0, 250],
    outputRange: [height * 0.58, height * 0.2], // Shrink but don't disappear completely for smoother unified scroll
    extrapolate: 'clamp',
  });

  const heroOpacityAnim = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [1, 0.2],
    extrapolate: 'clamp',
  });

  const headerOpacityAnim = scrollY.interpolate({
    inputRange: [200, 250],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const animatedScrollBarOpacity = scrollY.interpolate({
    inputRange: [height * 0.4, height * 0.5],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const scrollIndicatorSize = containerHeight > 0 && contentHeight > 0
    ? (containerHeight * containerHeight) / contentHeight
    : 0;

  const scrollIndicatorPosition = Animated.multiply(
    scrollY,
    containerHeight / contentHeight
  ).interpolate({
    inputRange: [0, Math.max(0, contentHeight - containerHeight)],
    outputRange: [0, Math.max(0, containerHeight - scrollIndicatorSize)],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Fixed Reading Header (Top) */}
      <Animated.View style={[styles.readingHeaderFixed, { opacity: headerOpacityAnim }]}>
        <SafeAreaView style={styles.readingHeaderContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={28} color="#000" />
          </TouchableOpacity>
          <Text style={styles.readingHeaderTitle}>The Rise Of Sun</Text>
          <View style={{ width: 40 }} />
        </SafeAreaView>
      </Animated.View>

      {/* Unified Main ScrollView */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        onContentSizeChange={(w, h) => setContentHeight(h)}
        onLayout={(e) => setContainerHeight(e.nativeEvent.layout.height)}
        scrollEventThrottle={16}
        style={styles.mainScrollView}
        contentContainerStyle={styles.mainScrollContent}
      >
        {/* Hero Section (Part of ScrollView) */}
        <Animated.View style={[styles.heroContainer, { height: heroHeightAnim, opacity: heroOpacityAnim }]}>
          <Image
            source={require('../assets/story_wolf.png')}
            style={styles.heroImage}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.5)']}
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

            <View style={styles.interactionCol}>
              <View style={styles.statIconGroup}>
                <TouchableOpacity style={styles.interactionBtn}>
                  <Ionicons name="volume-high" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
              <View style={styles.statIconGroup}>
                <TouchableOpacity style={styles.interactionBtn}>
                  <Ionicons name="thumbs-down" size={22} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.statCount}>234</Text>
              </View>
              <View style={styles.statIconGroup}>
                <TouchableOpacity style={styles.interactionBtn}>
                  <Ionicons name="thumbs-up" size={22} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.statCount}>234</Text>
              </View>
              <View style={styles.statIconGroup}>
                <TouchableOpacity style={styles.interactionBtn}>
                  <MaterialCommunityIcons name="comment" size={22} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.statCount}>234</Text>
              </View>
              <View style={styles.statIconGroup}>
                <TouchableOpacity style={styles.interactionBtn}>
                  <Ionicons name="arrow-redo-sharp" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.statCount}>234</Text>
              </View>
            </View>

            <View style={styles.viewsContainerPlain}>
              <Text style={styles.viewsTextPlain}>25k views</Text>
            </View>
          </SafeAreaView>
        </Animated.View>

        {/* Story Content Area */}
        <View style={styles.detailsContent}>
          <Text style={styles.genreText}>Fiction</Text>
          <Text style={styles.storyTitle}>The Rise Of Sun</Text>
          <Text style={styles.authorName}>Julia Macavoy</Text>
          <Text style={styles.storyText}>{STORY_TEXT}</Text>
          <View style={{ height: 150 }} />
        </View>
      </Animated.ScrollView>

      {/* Custom Vertical Scrollbar Thumb (Outside ScrollView) */}
      <Animated.View style={[styles.scrollbarTrackFixed, { opacity: animatedScrollBarOpacity }]}>
        <Animated.View
          style={[
            styles.scrollbarThumb,
            {
              height: scrollIndicatorSize,
              transform: [{ translateY: scrollIndicatorPosition }]
            }
          ]}
        />
      </Animated.View>

      {/* Custom Bottom Bar */}
      <View style={styles.bottomBarWrapper} pointerEvents="box-none">
        <View style={styles.svgWrapper} pointerEvents="none">
          <Svg width={width * 0.90} height={85} viewBox={`0 0 ${width * 0.90} 85`}>
            <Path
              d={`
         M 37.5 10
         H ${(width * 0.90 - 110) / 2}
         C ${(width * 0.90 - 110) / 2 + 20} 10, ${(width * 0.90 - 110) / 2 + 25} 50, ${width * 0.90 / 2} 50
         S ${(width * 0.90 + 110) / 2 - 20} 10, ${(width * 0.90 + 110) / 2} 10
         H ${width * 0.90 - 37.5}
         A 37.5 37.5 0 0 1 ${width * 0.90 - 37.5} 85
         H 37.5
         A 37.5 37.5 0 0 1 37.5 10
         Z
       `}
              fill="#fff"
              stroke="#E0BBE4"
              strokeWidth="0.8"
            />
          </Svg>
        </View>

        <View style={styles.bottomBarContent} pointerEvents="box-none">
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigation.navigate('MainTabs')}
            activeOpacity={0.7}
          >
            <Ionicons name="home-outline" size={26} color="#BBB" />
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <View style={styles.fabPlaceholder}>
            <TouchableOpacity
              style={styles.fabWrapper}
              onPress={() => navigation.navigate('AIGeneration')}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={['#D500F9', '#AA00FF']}
                style={styles.fab}
              >
                <Ionicons name="add" size={36} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Profile' })}
            activeOpacity={0.7}
          >
            <Ionicons name="person-outline" size={26} color="#BBB" />
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainScrollView: {
    flex: 1,
  },
  mainScrollContent: {
    flexGrow: 1,
  },
  heroContainer: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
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
  interactionCol: {
    position: 'absolute',
    right: 20,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statIconGroup: {
    alignItems: 'center',
    marginBottom: 15,
  },
  interactionBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  statCount: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  viewsContainerPlain: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  viewsTextPlain: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  detailsContent: {
    paddingHorizontal: 25,
    paddingTop: 20,
    backgroundColor: '#fff',
  },
  genreText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  storyTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  authorName: {
    fontSize: 18,
    color: '#666',
    marginBottom: 25,
  },
  storyText: {
    fontSize: 18,
    lineHeight: 30,
    color: '#333',
    textAlign: 'left',
  },
  scrollbarTrackFixed: {
    position: 'absolute',
    right: 15,
    top: height * 0.2,
    bottom: 120,
    width: 4,
    backgroundColor: '#F0F0F0',
    borderRadius: 2,
    zIndex: 10,
  },
  scrollbarThumb: {
    width: 4,
    backgroundColor: '#AA00FF',
    borderRadius: 2,
  },
  bottomBarWrapper: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 35 : 25,
    left: 0,
    right: 0,
    height: 85,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  svgWrapper: {
    position: 'absolute',
    top: 0,
    width: width * 0.90,
    height: 85,
    shadowColor: '#9C27B0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 12,
  },
  bottomBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    width: width * 0.90,
    height: 75,
    marginBottom: 5,
    zIndex: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
  },
  navText: {
    fontSize: 11,
    color: '#BBB',
    marginTop: 4,
    fontWeight: '500',
  },
  fabPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabWrapper: {
    width: 65,
    height: 65,
    top: -28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    width: 65,
    height: 65,
    borderRadius: 33,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D500F9',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  readingHeaderFixed: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    zIndex: 100,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  readingHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
    marginTop: Platform.OS === 'android' ? 30 : 0,
  },
  readingHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
