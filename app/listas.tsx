import { Title } from "@/components/Title";
import { StyleSheet, Text, View } from "react-native";

// comentario de una linea
/*
React native 
comentarios largos
*/
export default function Index() {
  let name = "oli";
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, doloribus
        ut officiis ex consequatur minima aliquid accusantium optio veniam
        dolorum iure asperiores facilis ratione fuga velit facere eaque repellat
        porro!
      </Text>
      <Text style={styles.text}>{name}</Text>
      <Title title="pipi" name="popo">
        {/* Lo que esta adentro es un children */}
      </Title>
      <Title title="popopo" name="popo"></Title>

      {/* comentario dentro del componente */}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "linearGradient rgba(149, 10, 241, 1)",
    fontSize: 40,
    fontWeight: "bold",
  },
});
