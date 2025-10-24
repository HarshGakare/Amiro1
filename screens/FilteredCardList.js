// FilteredCardList.js
import React from 'react';
import { View, Text, FlatList, StyleSheet,Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { useFonts } from 'expo-font';

const isToday = (someDate) => {
  const today = new Date();
  return (
    someDate.getDate() === today.getDate() &&
    someDate.getMonth() === today.getMonth() &&
    someDate.getFullYear() === today.getFullYear()
  );
};

const isThisWeek = (someDate) => {
  const now = new Date();
  const weekStart = new Date(now);
  const weekEnd = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  weekEnd.setDate(weekStart.getDate() + 6);
  weekStart.setHours(0, 0, 0, 0);
  weekEnd.setHours(23, 59, 59, 999);
  return someDate >= weekStart && someDate <= weekEnd;
};

const isThisMonth = (someDate) => {
  const now = new Date();
  return (
    someDate.getMonth() === now.getMonth() &&
    someDate.getFullYear() === now.getFullYear()
  );
};

const filterData = (data, filter) => {
  switch (filter) {
    case 'Today':
      return data.filter((item) => isToday(new Date(item.date)));
    case 'This Week':
      return data.filter((item) => isThisWeek(new Date(item.date)));
    case 'This Month':
      return data.filter((item) => isThisMonth(new Date(item.date)));
    default:
      return data;
  }
};

const sampleData = [
  { id: '1', title: 'Today Card', date: new Date()  },
   { id: '11', title: 'Today Card', date: new Date() },
  { id: '2', title: 'Week Card 1', date: new Date(Date.now() - 1 * 86400000) },
  { id: '3', title: 'Week Card 2', date: new Date(Date.now() - 2 * 86400000) },
  { id: '4', title: 'Week Card 3', date: new Date(Date.now() - 3 * 86400000) },
  { id: '5', title: 'Month Card 1', date: new Date(Date.now() - 8 * 86400000) },
  { id: '6', title: 'Month Card 2', date: new Date(Date.now() - 12 * 86400000) },
  { id: '7', title: 'Month Card 3', date: new Date(Date.now() - 15 * 86400000) },
  { id: '8', title: 'Month Card 4', date: new Date(Date.now() - 18 * 86400000) },
  { id: '9', title: 'Month Card 5', date: new Date(Date.now() - 21 * 86400000) },
  { id: '10', title: 'Month Card 6', date: new Date(Date.now() - 25 * 86400000) }
];

export default function FilteredCardList({ filter, data }) {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const filtered = filterData(data || sampleData, filter);

const renderItem = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.headerRow}>
      <Image source={item.image} style={styles.profileImage} />
      <View style={styles.infoText}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.details}>{item.gender}, {item.age} yrs</Text>
      </View>
    </View>

    <MaskedView maskElement={<Text style={styles.maskText}>12 profiles found</Text>}>
      <LinearGradient colors={['#716FF0', '#F94867']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={styles.transparentText}>12 profiles found</Text>
      </LinearGradient>
    </MaskedView>

    <Text style={styles.date}>{new Date(item.date).toDateString()}</Text>
  </View>
);

  return (
    <FlatList
      data={filtered}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>No cards to display.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 10,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  date: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
    fontFamily: 'Aeonik-Regular',
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    fontFamily: 'Aeonik-Regular',
    color: '#999',
  },
  maskText: { fontSize: 18 ,fontFamily: 'Aeonik-Regular',},
  transparentText: { fontSize: 18,fontFamily: 'Aeonik-Regular', opacity: 0 },
  profileImage: {
  width: 50,
  height: 50,
  borderRadius: 25,
  marginRight: 10,
},
headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
},
infoText: {
  flexDirection: 'column',
},
name: {
  fontSize: 21,
  fontFamily: 'Aeonik-Bold',
  fontWeight: 900,
},
details: {
  fontSize: 16,
  fontFamily: 'Aeonik-Regular',
  color: '#777',
},

});
