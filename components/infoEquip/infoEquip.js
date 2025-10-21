import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

const InfoEquip = ({ nom }) => {
  return (
    
    <View style={styles.container}>
        <View style={styles.container}>
            <Image
            style={styles.escutEquip}
            resizeMode="contain"
            source={require("../../assets/clubs/vlc.png")}
            />
            <Text style={styles.nomEquip}>Valencia C.F.</Text>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin:5,
    backgroundColor: "#d8fb59ff",
    alignItems: "center",
    justifyContent: "center",
    borderColor:'black',
    borderWidth:1,
    borderRadius:5,
  },
  escutEquip: {
    flex: 0.70,
    aspectRatio:0.70,
  },
  nomEquip: {
    flex: 0.30,
    textAlign:"center",
    fontWeight:"bold",
    fontSize: 18,
  }
  

});
export default InfoEquip;
