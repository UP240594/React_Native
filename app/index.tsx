import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function index() {
  /*Aqui van los hooks*/
  const [value, setValue] = useState<number>(3);
  /*Aqui va la logica de programacion*/
  const increment = () => {
    setValue(value + 1);
  };

  const decrement = () => {
    setValue(value - 1);
  };

  const reset = () => {
    setValue(0);
  };

  return (
    <View style={style.view}>
      <View>
        <Text style={style.textView}>{value}</Text>
      </View>

      <View style={style.container}>
        <Pressable style={style.btn}>
          <Text style={style.btnText} onPress={decrement} onLongPress={reset}>
            -1
          </Text>
        </Pressable>
        <Pressable style={style.btn} onPress={increment} onLongPress={reset}>
          <Text style={style.btnText}>+1</Text>
        </Pressable>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  view: {
    flex: 1,
    backgroundColor: "#cd9aeb",
  },
  container: {
    backgroundColor: "#44056867",
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  btn: {
    margin: 90,
    padding: 50,
    backgroundColor: "#8a0796",
    borderRadius: 90,
    gap: 900,
    letterSpacing: 10,
    justifyContent: "space-between",
  },
  btnText: {
    color: "#ffff",
    fontSize: 20,
  },

  textView: {
    flex: 1,
    color: "#380238",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 90,
    fontSize: 90,
    textAlign: "center",
    alignContent: "center",
  },
});
