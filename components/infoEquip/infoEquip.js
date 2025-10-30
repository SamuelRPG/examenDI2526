
import {React, useEffect} from 'react';
import { StyleSheet, Text, View, Image } from "react-native";
import { getFitxaEquip, getObjEquip } from "../../utils/funcionsEquips";
import * as ScreenOrientation from 'expo-screen-orientation';

const InfoEquip = ({ nom }) => {

  useEffect(() => {
    const unlockScreenOerientation = async () => {
      await ScreenOrientation.unlockAsync()
    }
    unlockScreenOerientation()
  }, []);

  const estaEnOrientacioApaisada=()=>{
    if ( ScreenOrientation.Orientation===ScreenOrientation.Orientation.LANDSCAPE_RIGHT ||
    ScreenOrientation.Orientation===ScreenOrientation.Orientation.LANDSCAPE_LEFT) 
     return true;
    else
      return false;
  }

  //Obtenim la fitxa de l'equip
  const objecte = getObjEquip(nom);
  const fitxaEquip = getFitxaEquip(objecte);
  let orientacio = (estaEnOrientacioApaisada?'column':'row');

  return (
    <View style={styles.container}>
      <View style={{flex:2, flexDirection:orientacio}}>
        <Image
          style={styles.escutEquip}
          resizeMode="contain"
          source={{
            uri: fitxaEquip.imatgeEscut,
          }}
        />
      </View>
      <View style={{alignItems: "center",justifyContent: "center", flex: 1, margin:5}}>
          <Text  style={styles.nomEquip}>{fitxaEquip.nom}</Text>
          <Text style={styles.anyFundacio}>
            {fitxaEquip.anyFundacio}
          </Text>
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
    alignContent:"center",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 5,
    minHeight:'10%',
    minWidth:'10%'
  },
  escutEquip: {
    flex: 1,
    aspectRatio: 1,
    margin:'1%',
  },
  nomEquip: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  anyFundacio: {
    textAlign: "center",
    fontSize: 18,
    color: "#646953",
  },
});
export default InfoEquip;
