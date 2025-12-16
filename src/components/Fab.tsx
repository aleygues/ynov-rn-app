import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors } from '../../common';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    borderRadius: '100%',
    width: 64,
    height: 64,
    bottom: 16,
    right: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    // shadow props for ios
    shadowColor: '#000',
    shadowOffset: {
      width: 5,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    // shadow props for android
    elevation: 4,
  },
});

export function Fab(props: {
  color: 'primary';
  iconName: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[styles.container, { backgroundColor: colors[props.color] }]}
    >
      <Icon name={props.iconName} color="white" size={32} />
    </TouchableOpacity>
  );
}
