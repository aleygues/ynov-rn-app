import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  container: { display: 'flex', flexDirection: 'row', gap: 4 },
});

export function Row(props: { children: React.ReactNode }) {
  return <View style={styles.container}>{props.children}</View>;
}
