import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderColor: '#AFAFAF',
    borderRadius: 12,
    display: 'flex',
    gap: 8,
    backgroundColor: 'white',
    overflow: 'hidden',
  },
  contentContainer: {
    padding: 12,
  },
  title: {
    fontSize: 16,
  },
  content: {
    fontSize: 14,
  },
  image: {
    width: '100%',
    height: 200,
  },
});

export function Card(props: {
  title: string;
  content: string;
  imageUri: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.container} onPress={props.onPress}>
      {props.imageUri && (
        <Image source={{ uri: props.imageUri }} style={styles.image} />
      )}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.content}>{props.content}</Text>
      </View>
    </TouchableOpacity>
  );
}
