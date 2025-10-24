import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, Image, StyleSheet, Animated, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const icons = [
  {
    default: require('../photos/icon1.png'),
    active: require('../photos/icon-active.png'),
  },
  {
    default: require('../photos/icon2.png'),
    active: require('../photos/icon2-active.png'),
  },
  {
    default: require('../photos/icon3.png'),
    active: require('../photos/icon3-active.png'),
  },
  {
    default: require('../photos/icon4.png'),
    active: require('../photos/icon4-active.png'),
  },
{
    default: require('../photos/icon5.png'),
    active: require('../photos/icon5-active.png'),
  },
  {
    default: require('../photos/icon6.png'),
    active: require('../photos/icon6-active.png'),
  },
];


export default function BottomNavigation({ selectedIndex, setSelectedIndex }) {
  const indicatorX = useRef(new Animated.Value(0)).current;
  const iconWidth = useRef(0);

  const handlePress = (index) => {
    setSelectedIndex(index);
    Animated.spring(indicatorX, {
      toValue: index * iconWidth.current,
      friction: 7,
      tension: 80,
      useNativeDriver: false,
    }).start();
  };

  const handleLayout = (event) => {
    const width = event.nativeEvent.layout.width / icons.length;
    iconWidth.current = width;
    indicatorX.setValue(selectedIndex * width);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container} onLayout={handleLayout}>
      
       
        {/* Icons */}
        {icons.map((icon, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handlePress(index)}
            style={styles.button}
            activeOpacity={0.8}
          >
            <Image
              source={selectedIndex === index ? icon.active : icon.default}
              style={[
                styles.icon,
                selectedIndex === index && styles.activeIcon,
              ]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 10,
    elevation: 4,
    width: SCREEN_WIDTH * 0.9,
    justifyContent: 'space-around',
    position: 'relative',
    border: 1,
    borderColor: "#ECECEC"
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  icon: {
    width: 35,
    height: 35,
    
  },
  activeIcon: {
    tintColor: null, // removes tint if active icon is colored image
  },
});
