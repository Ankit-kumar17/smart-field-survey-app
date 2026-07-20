import { Pressable, Text, StyleSheet } from "react-native";

export default function QuickActionCard({ title, onPress }) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  card:{
    backgroundColor:"#2563EB",
    padding:18,
    borderRadius:12,
    width:"47%",
    marginVertical:8
  },

  text:{
    color:"white",
    fontSize:18,
    fontWeight:"600",
    textAlign:"center"
  }

});