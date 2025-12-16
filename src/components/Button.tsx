import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../../common';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  label: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },
});

export function Button(props: { label: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.container} onPress={props.onPress}>
      <Text style={styles.label}>{props.label}</Text>
    </TouchableOpacity>
  );
}
