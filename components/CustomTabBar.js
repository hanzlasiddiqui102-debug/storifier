import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = width * 0.90;
const BAR_HEIGHT = 75;
const CURVE_WIDTH = 110;
const CURVE_HEIGHT = 40;

const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.tabBarWrapper} pointerEvents="box-none">
        <Svg
          width={TAB_BAR_WIDTH}
          height={BAR_HEIGHT + 10}
          viewBox={`0 0 ${TAB_BAR_WIDTH} ${BAR_HEIGHT + 10}`}
          style={styles.svg}
        >
          <Path
            d={`
              M ${BAR_HEIGHT / 2} 10
              H ${(TAB_BAR_WIDTH - CURVE_WIDTH) / 2}
              C ${(TAB_BAR_WIDTH - CURVE_WIDTH) / 2 + 20} 10, ${(TAB_BAR_WIDTH - CURVE_WIDTH) / 2 + 25} ${CURVE_HEIGHT + 10}, ${TAB_BAR_WIDTH / 2} ${CURVE_HEIGHT + 10}
              S ${(TAB_BAR_WIDTH + CURVE_WIDTH) / 2 - 20} 10, ${(TAB_BAR_WIDTH + CURVE_WIDTH) / 2} 10
              H ${TAB_BAR_WIDTH - BAR_HEIGHT / 2}
              A ${BAR_HEIGHT / 2} ${BAR_HEIGHT / 2} 0 0 1 ${TAB_BAR_WIDTH - BAR_HEIGHT / 2} ${BAR_HEIGHT + 10}
              H ${BAR_HEIGHT / 2}
              A ${BAR_HEIGHT / 2} ${BAR_HEIGHT / 2} 0 0 1 ${BAR_HEIGHT / 2} 10
              Z
            `}
            fill="#fff"
            stroke="#E0BBE4"
            strokeWidth="0.8"
          />
        </Svg>

        <View style={styles.content}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            if (route.name === 'Create') {
              return (
                <View key={route.key} style={styles.fabPlaceholder}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('AIGeneration')}
                    style={styles.fabWrapper}
                    activeOpacity={0.9}
                  >
                    <LinearGradient
                      colors={['#D500F9', '#7B1FA2']}
                      style={styles.fab}
                    >
                      <Ionicons name="add" size={36} color="#fff" />
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              );
            }

            const iconName = route.name === 'Home' ? (isFocused ? 'home' : 'home-outline') : (isFocused ? 'person' : 'person-outline');
            const label = route.name;

            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.tabItem}
                activeOpacity={0.7}
              >
                <Ionicons name={iconName} size={26} color={isFocused ? '#D500F9' : '#BBB'} />
                <Text style={[styles.navText, isFocused && styles.navTextActive]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 35 : 25,
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBarWrapper: {
    width: TAB_BAR_WIDTH,
    height: BAR_HEIGHT + 10,
    justifyContent: 'flex-end',
    shadowColor: '#9C27B0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 12,
  },
  svg: {
    position: 'absolute',
    top: 0,
  },
  content: {
    flexDirection: 'row',
    height: BAR_HEIGHT,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginBottom: 5,
  },
  tabItem: {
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
  navTextActive: {
    color: '#D500F9',
    fontWeight: 'bold',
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
    zIndex: 10,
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
});

export default CustomTabBar;
