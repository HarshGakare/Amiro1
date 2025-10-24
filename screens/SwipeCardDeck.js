import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import ProfileCard from '../screens/ProfileCard';
import { useFonts } from 'expo-font';
import pic1 from '../photos/pic1.jpg';
import pic2 from '../photos/pic2.jpg';
import pic3 from '../photos/pic3.jpg';
import pic4 from '../photos/pic4.jpg';
import pic5 from '../photos/pic5.jpg';
import pic6 from '../photos/pic6.jpg';
import pic7 from '../photos/pic7.jpg';

const { width, height } = Dimensions.get('window');

// 💡 use responsive multipliers
const BASE_WIDTH = 390;  // iPhone 14 base
const scale = width / BASE_WIDTH;

const profiles = [
  { id: '1', name: 'Vaishnavi Makheeja', age: '23', lastSeen: 'Seen 15 mins ago at CCD', image: pic1 },
  { id: '2', name: 'Riya Sharma', age: '26', lastSeen: 'Online now', image: pic2 },
  { id: '3', name: 'Anjali Mehta', age: '25', lastSeen: 'Seen 5 mins ago at Starbucks', image: pic3 },
  { id: '4', name: 'Simran Kaur', age: '22', lastSeen: 'Seen 2 hrs ago near MG Road', image: pic4 },
  { id: '5', name: 'Neha Verma', age: '25', lastSeen: 'Seen 10 mins ago at CCD', image: pic5 },
  { id: '6', name: 'Aditi Nair', age: '24', lastSeen: 'Active 1 hr ago', image: pic6 },
  { id: '7', name: 'Kartik Singh', age: '26', lastSeen: 'Online now', image: pic7 },
];

export default function SwipeCardDeck() {
  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const [stack, setStack] = useState(profiles);
  const [history, setHistory] = useState([]);

  const offsetX = useSharedValue(0);
  const rotate = useSharedValue(0);

  const topCardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: offsetX.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const handleSwipe = (direction) => {
    if (stack.length === 0) return;

    const currentCard = stack[0];
    const moveX = direction === 'left' ? -width * 1.2 : width * 1.2;

    rotate.value = withTiming(direction === 'left' ? -12 : 12, { duration: 250 });
    offsetX.value = withTiming(moveX, { duration: 300 }, () => {
      runOnJS(setHistory)([{ ...currentCard, direction }, ...history]);
      runOnJS(setStack)(stack.slice(1));
      offsetX.value = 0;
      rotate.value = 0;
    });
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const lastLeftCardIndex = history.findIndex((c) => c.direction === 'left');
    if (lastLeftCardIndex === -1) return;

    const lastCard = history[lastLeftCardIndex];
    const newHistory = history.filter((_, i) => i !== lastLeftCardIndex);
    setHistory(newHistory);
    setStack([lastCard, ...stack]);

    offsetX.value = -width * 1.1;
    rotate.value = -10;
    offsetX.value = withTiming(0, { duration: 350 });
    rotate.value = withTiming(0, { duration: 350 });
  };

  return (
    <View style={styles.container}>
      {stack.length === 0 ? (
        <View style={styles.notFoundBox}>
          <Text style={styles.notFoundText}>No Profiles Found 😢</Text>
        </View>
      ) : (
        stack
          .slice(0, 3)
          .reverse()
          .map((item, i, arr) => {
            const index = arr.length - i - 1;
            const isTop = index === 0;

            // 🎯 make spacing and scale responsive
            const scaleDown = 0.03 * scale;
            const translateYGap = 40 * scale;
            const scaleValue = 1 - index * scaleDown;
            const translateY = -index * translateYGap;
            const zIndex = 3 - index;

            return (
              <ProfileCard
                key={item.id}
                {...item}
                style={[
                  styles.card,
                  {
                    transform: [{ translateY }, { scale: scaleValue }],
                    zIndex,
                  },
                  isTop && topCardAnimatedStyle,
                ]}
                animatedOffsetX={isTop ? offsetX : undefined}
                animatedRotate={isTop ? rotate : undefined}
                onLike={() => handleSwipe('right')}
                onDislike={() => handleSwipe('left')}
                onUndo={handleUndo}
              />
            );
          })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  card: {
    position: 'absolute',
    bottom: 0,
  },
  notFoundBox: {
    alignItems: 'center',
    justifyContent: 'center',
    height: height * 0.5,
  },
  notFoundText: {
    fontSize: 22 * (width / 390),
    color: '#666',
    fontFamily: 'Aeonik-Bold',
    fontWeight: '600',
  },
});
