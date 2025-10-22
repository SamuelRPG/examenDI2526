import {React, useEffect} from 'react';
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import InfoPartit from "./components/infoPartit/infoPartit";
import * as ScreenOrientation from 'expo-screen-orientation';

const App = () => {

  useEffect(() => {
    const unlockScreenOerientation = async () => {
      await ScreenOrientation.unlockAsync()
    }
    unlockScreenOerientation()
  }, [])


  return (
    <View style={styles.container}>
      <Text style={styles.titol}>Llistat de partits:</Text>
      <StatusBar style="auto" />
      <View style={{flex:0.25}}>
        <InfoPartit local="Valencia" visitant="Villarreal" hora="20:30" estadi={null}/>
      </View>
      <View style={{flex:0.25}}>
        <InfoPartit local="Levante" visitant="Barcelona" hora="20:30" estadi={null}/>
      </View>
      <View style={{flex:0.25}}>
        <InfoPartit local="Girona" visitant="Elche" hora="20:30" estadi={null}/>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop:20,
    backgroundColor: "#fff",
  },
  titol: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign:'center',

  }
});
export default App;
