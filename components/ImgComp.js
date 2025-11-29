import React from "react";
import { View, Text, ImageBackground, StyleSheet } from "react-native";

export default function ImgComp() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/pexels.jpg")}
        style={styles.image}
        resizeMode="cover"
        imageStyle={{ borderRadius: 15 }}
      >
        <View style={styles.textContainer}>
          <Text style={styles.text}>Wallpaper of the day!</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop:10,
    borderRadius:15,
  },
  image: {
    width: "100%",
    height: 250,
    justifyContent: "flex-end",
    borderRadius:15,
    height:160
  },
  textContainer: {
    backgroundColor: "rgba(0,0,0,0.5)", 
    padding: 10,
    borderBottomEndRadius:15,
    borderBottomStartRadius:15
  },
  text: {
    color: "white",
    fontSize: 15,
    textAlign:'center'
  },
});
