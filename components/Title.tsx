import { StyleSheet, Text, View } from "react-native";
interface Props {
  title: string;
  name: string;
}
export function Title({ title, name }: Props) {
  return (
    <View>
      <Text style={styles.text}>
        {title} , {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "rgba(240, 8, 143, 0.79)",
    fontSize: 40,
    fontWeight: "bold",
  },
});
