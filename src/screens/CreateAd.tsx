import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import { useState } from 'react';
import { View } from 'react-native';
import { InputImage, InputPrice, InputText } from '../components/Input';
import { Asset } from 'react-native-image-picker';
import { Button } from '../components/Button';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(resolve, reject);
  });
}

export function CreateAdScreen() {
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState<Asset | null>(null);

  async function onSubmit() {
    if (image) {
      const formData = new FormData();

      formData.append('image', {
        uri: image.uri,
        type: image.type,
        name: image.fileName,
      });
      formData.append('name', name);

      /* const currentLocation = await getCurrentPosition();
      formData.append('lng', currentLocation.coordinates.longitude);
      formData.append('lat', currentLocation.coordinates.latitude); */

      const result = await axios.post(
        'http://10.0.2.2:3000/api/ads',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      console.log(result.data);
      Toast.show({
        text1: 'Annonce créée',
        type: 'success',
      });
      navigation.navigate('Ad', { adId: result.data.data.id }, { merge: true });
    } else {
      Toast.show({
        text1: "Impossible de créer l'annonce",
        type: 'error',
      });
    }
  }

  return (
    <View style={{ flex: 1, gap: 8, padding: 16 }}>
      <InputText value={name} onChange={setName} label={'Nom'} />
      <InputPrice value={price} onChange={setPrice} label={'Prix €'} />
      <InputImage value={image} onChange={setImage} label="Image" />
      <Button label="Envoyer" onPress={onSubmit} />
    </View>
  );
}
