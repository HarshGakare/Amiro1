// FilteredCardScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { useFonts } from 'expo-font';
const isToday = (date) => {
  const today = new Date();
  return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
};

const isThisWeek = (date) => {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay()); // week start: Sunday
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
    if (filter === 'This Week') return isThisWeek(d);
    if (filter === 'This Month') return isThisMonth(d);
    return true;
  });
};

export default function FilteredCardScreen({ filter = 'Today', data = [] }) {
    const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const filteredData = applyFilter(data, filter);

  const renderCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.userRow}>
        <Image source={item.image} style={styles.userImage} />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.cardTitle}>
            {item.name ? `${item.name}, ${item.age ?? ''}` : item.title}
          </Text>
          {item.gender ? <Text style={styles.cardSubtitle}>{item.gender}</Text> : null}
        </View>
      </View>

      <Text style={styles.taskTitle}>{item.title}</Text>
      <Text style={styles.cardDate}>{new Date(item.date).toDateString()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <MaskedView maskElement={<Text style={styles.maskText}>{filteredData.length} profiles found</Text>}>
          <LinearGradient colors={['#716FF0', '#F94867']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            {/* This text fills the masked area with the gradient */}
            <Text style={styles.gradientText}>{filteredData.length} profiles found</Text>
          </LinearGradient>
        </MaskedView>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCard}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.noData}>No data found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 0, backgroundColor: '#FAFAFA' },
  headerRow: { paddingVertical: 12, paddingHorizontal: 8 },
  maskText: { fontSize: 18, fontFamily: 'Aeonik-Bold',fontWeight: 900, backgroundColor: 'transparent' },
  gradientText: { fontSize: 18, fontFamily: 'Aeonik-Bold', fontWeight: 900, backgroundColor: 'transparent' },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginHorizontal: 8,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  userImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#ccc' },
  cardTitle: { fontSize: 16, fontFamily: 'Aeonik-Bold',fontWeight: 900, },
  cardSubtitle: { fontSize: 14,fontFamily: 'Aeonik-Regular', color: '#555' },
  taskTitle: { fontSize: 15,fontFamily: 'Aeonik-Bold',fontWeight: 600, marginTop: 5 },
  cardDate: { fontSize: 14,fontFamily: 'Aeonik-Regular', color: '#777', marginTop: 5 },
  noData: { textAlign: 'center', marginTop: 20, fontSize: 16,fontFamily: 'Aeonik-Regular', color: '#aaa' },
});
