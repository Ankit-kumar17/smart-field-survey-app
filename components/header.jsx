import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Smart Field Survey
      </Text>

      <Text style={styles.subtitle}>
        Welcome Ankit
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    backgroundColor:"#2563EB",
    padding:20,
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20
  },

  title:{
    color:"white",
    fontSize:24,
    fontWeight:"bold"
  },

  subtitle:{
    color:"white",
    marginTop:5,
    fontSize:16
  }

});