import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";
import { getFitxaEquip, getObjEquip } from "../../utils/funcionsEquips";

const InfoEquip = ({ nom }) => {
  //Obtenim la fitxa de l'equip
  const objecte = getObjEquip(nom);
  const fitxaEquip = getFitxaEquip(objecte);

  return (
    <View style={styles.container}>
      <View>
        <Image
          style={styles.escutEquip}
          resizeMode="cover"
          source={{
            uri: fitxaEquip.imatgeEscut,
          }}
        />
        <View>
          <Text  style={styles.nomEquip}>{fitxaEquip.nom}</Text>
          <Text style={{ color: "#646953" }}>
            {fitxaEquip.anyFundacio}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 5,
    backgroundColor: "#d8fb59ff",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 5,
  },
  escutEquip: {
    flex: 1,
    aspectRatio: 1,
  },
  nomEquip: {
    flex: 0.3,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  anyFundacio: {
    flex: 0.3,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});
export default InfoEquip;
