import { ScrollView, StyleSheet, View } from 'react-native';
import { Card } from '../../components/Card';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Fab } from '../../components/Fab';
import axios from 'axios';
import { useState } from 'react';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
  },
  scroll: {
    flex: 1,
    padding: 12,
    display: 'flex',
    gap: 6,
  },
});

export function HomeTabScreen() {
  const navigation = useNavigation();

  const [ads, setAds] = useState<
    {
      id: number;
      price: number;
      name: string;
      description: string;
      imageUri: string;
    }[]
  >([]);

  async function fetchAds() {
    const result = await axios.get(`http://10.0.2.2:3000/api/ads`);
    if (result.data.data) {
      setAds(result.data.data);
    }
  }

  useFocusEffect(() => {
    fetchAds();
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {ads.map(ad => (
          <Card
            key={ad.id}
            title={`${ad.name} - ${(ad.price / 100).toFixed(2)}€`}
            content={ad.description}
            imageUri={`http://10.0.2.2:3000${ad.imageUri}`}
            onPress={() => navigation.navigate('Ad', { adId: ad.id })}
          />
        ))}
      </ScrollView>
      <Fab
        color="primary"
        iconName="plus"
        onPress={() => navigation.navigate('CreateAd')}
      />
    </View>
  );
}
