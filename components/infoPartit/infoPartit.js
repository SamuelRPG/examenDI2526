import { StyleSheet, Text, View } from "react-native";
import { getFitxaEquip, getObjEquip } from "../../utils/funcionsEquips";
import InfoEquip from "../infoEquip/infoEquip";

const InfoPartit = ({ local, visitant, hora, estadi=null }) => {
  //Obtenim la fitxa de l'equip
  const objecte = getObjEquip(local);
  const equipLocal = getFitxaEquip(objecte);
  const objecte2 = getObjEquip(visitant);
  const equipVisitant = getFitxaEquip(objecte2);

  return (
    <View style={styles.container}>
      <View style={{flex:1 ,flexDirection:'row', alignContent:"space-evenly"}}>
          <InfoEquip nom={equipLocal.nom}/>
          <InfoEquip nom={equipVisitant.nom}/>
      </View>
      <View style={{flex:0.25 ,flexDirection:'row', alignItems:'center', }}>
        <Text style={{fontWeight:'bold'}}>{hora} </Text>
        <Text>{estadi===null?equipLocal.estadi:estadi}</Text>        
      </View>
    </View>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 5,
    backgroundColor: "#ecf0deff",
    alignItems: "center",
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
});
export default InfoPartit;
