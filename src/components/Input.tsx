import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { Button } from './Button';
import { Row } from './Row';

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    gap: 4,
  },
  input: {
    width: '100%',
    padding: 6,
    borderRadius: 6,
    backgroundColor: 'white',
  },
  label: {
    fontSize: 12,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
    objectFit: 'cover',
  },
});

export function InputText(props: {
  label: string;
  onChange: (text: string) => void;
  value: string;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        style={styles.input}
        value={props.value}
        onChangeText={props.onChange}
      />
    </View>
  );
}

export function InputPrice(props: {
  label: string;
  onChange: (priceInCents: number) => void;
  value: number;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        style={styles.input}
        value={`${props.value / 100}`}
        onChangeText={text => props.onChange(Number(text) * 100)}
      />
    </View>
  );
}

export function InputImage(props: {
  label: string;
  onChange: (image: Asset | null) => void;
  value: Asset | null;
}) {
  async function onPicture(type: 'camera' | 'gallery') {
    const result = await (type === 'camera'
      ? launchCamera
      : launchImageLibrary)({ mediaType: 'photo' });
    const file = result.assets?.[0];
    if (file) {
      props.onChange(file);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}</Text>
      {props.value && (
        <Image source={{ uri: props.value.uri }} style={styles.image} />
      )}
      <Row>
        <Button onPress={() => onPicture('camera')} label="Caméra" />
        <Button onPress={() => onPicture('gallery')} label="Galerie" />
        {props.value && (
          <Button onPress={() => props.onChange(null)} label="Supprimer" />
        )}
      </Row>
    </View>
  );
}
