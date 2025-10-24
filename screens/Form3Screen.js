import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

const screenWidth = Dimensions.get('window').width;
const BOX_SIZE = (screenWidth - 60) / 2; // 2 per row with padding

export default function Form3Screen({ navigation }) {


  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const [images, setImages] = useState([null, null, null, null, null, null]);

  const pickImage = async (index) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      const newImages = [...images];
      newImages[index] = result.assets[0].uri;
      setImages(newImages);
    }
  };

  const next = () => {
    navigation.navigate('Form4');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 40 }}>
        <Image
          source={require('../photos/Back_arrow.png')}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={styles.label}>Choose your best photos!</Text>

      <View style={styles.imageGrid}>
        {images.map((uri, index) => (
          <TouchableOpacity key={index} onPress={() => pickImage(index)}>
            <LinearGradient
              colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientBorder}
            >
              <View style={styles.imageWrapper}>
                {uri ? (
                  <Image source={{ uri }} style={styles.image} />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.plus}>＋</Text>
                  </View>
                )}
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity onPress={next} style={styles.btnGradient}>
        <LinearGradient
          colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientContainer}
        >
           <View style ={styles.btnblack}>
      <Text style={styles.btnText}>Next </Text>
  </View>

        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    marginTop: 32,
    padding: 16,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 24,
    fontFamily: 'Aeonik-Bold',
    marginBottom: 20,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  gradientBorder: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: 12,
    padding: 2, // border thickness
    marginBottom: 15,
  },
  imageWrapper: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F4F4',
  },
  plus: {
    fontSize: 32,
    color: '#999',
    fontFamily: 'Aeonik-Regular',
  },
  btnGradient: {
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 30,
    width: '100%',
  },
    gradientContainer: {
    paddingBottom: 4,
    borderRadius: 70,
    
  },
  btnText: {
    color: '#fff',
    fontSize: 23,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 600,
  },
  btnblack :{
    backgroundColor: "#000",
    width:"100%",
     paddingVertical: 12,
    paddingHorizontal: 32,
     borderRadius: 70,
     alignItems: 'center',
  }
});
