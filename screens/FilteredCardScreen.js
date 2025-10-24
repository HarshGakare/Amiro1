import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import MaskedView from '@react-native-masked-view/masked-view';
import { useFonts } from 'expo-font';

import cross from  '../photos/cross.png';

const isToday = (date) => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

const isYesterday = (date) => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  return (
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear()
  );
};

const isThisWeek = (date) => {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay());
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return date >= start && date <= end;
};

const isThisMonth = (date) => {
  const now = new Date();
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
};

const applyFilter = (data, filter) => {
  if (!data) return [];
  return data.filter((item) => {
    const d = new Date(item.date);
    if (filter === 'Today') return isToday(d);
    if (filter === 'Yesterday') return isYesterday(d);
    if (filter === 'This Week') return isThisWeek(d);
    if (filter === 'This Month') return isThisMonth(d);
    return true;
  });
};

// 🪶 Each Card Component
function ProfileCard({ item, filter }) {
  const [expanded, setExpanded] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleExpand = () => {
    const toValue = expanded ? 0 : 1;
    Animated.timing(animation, {
      toValue,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    }).start();
    setExpanded(!expanded);
  };

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const heightAnim = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 110], 
  });

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={item.image} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.details}>
            {item.age} ({item.gender})
          </Text>
          <Text style={styles.crossText}>
             <Image source={cross} style={styles.cross} />
          Crossed each {filter.toLowerCase()} at Barcos</Text>
        </View>

        <TouchableOpacity onPress={toggleExpand} activeOpacity={0.8}>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="chevron-up" size={22} color="#666" />
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Animated description */}
      <Animated.View style={[styles.expandArea, { maxHeight: heightAnim }]}>
        <Text style={styles.bio} numberOfLines={expanded ? undefined : 2}>
          {item.bio}
        </Text>
      </Animated.View>

      <TouchableOpacity activeOpacity={0.8}>
        <LinearGradient
          colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.btn}
        >
          <Text style={styles.btnText}>Talk to {item.name.split(' ')[0]}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

export default function FilteredCardScreen({ filter = 'Today', data = [] }) {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const filteredData = applyFilter(data, filter);

  return (
    <View style={styles.container}>
      <MaskedView maskElement={<Text style={styles.maskText}>{filteredData.length} profiles found</Text>}>
        <LinearGradient colors={['#716FF0', '#F4476D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
          <Text style={styles.gradientText}>{filteredData.length} profiles found</Text>
        </LinearGradient>
      </MaskedView>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProfileCard item={item} filter={filter} />}
        ListEmptyComponent={<Text style={styles.empty}>No profiles found.</Text>}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: 12 },
  maskText: { fontSize: 23, fontFamily: 'Aeonik-Bold',fontWeight: 600, },
  gradientText: { fontSize: 23, fontFamily: 'Aeonik-Bold',fontWeight: 600, opacity: 0 },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginVertical: 10,
    padding: 14,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  image: { width: 92, height: 85, borderRadius: 8, marginRight: 12 },
  name: { fontSize: 21, fontFamily: 'Aeonik-Bold',fontWeight: 900, color: '#000' },
  details: { fontSize: 21,fontFamily: 'Aeonik-Regular', color: '#000' },
  crossText: { fontSize: 16, fontFamily: 'Aeonik-Regular',color: '#8B8B8B', marginTop: 2 },
  expandArea: {
    overflow: 'hidden',
    marginTop: 8,
  },
  bio: {
    fontSize: 15,
    color: '#3F3F3F',
    lineHeight: 20,
    fontFamily: 'Aeonik-Regular',
  },
  btn: {
    marginTop: 10,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    fontFamily: 'Aeonik-Regular',
  },
  btnText: { color: '#fff', fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 20, color: '#888' },
  cross : {
    width : 18,
    height: 14,
    paddingRight: 6
  }
});
