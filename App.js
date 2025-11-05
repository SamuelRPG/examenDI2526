import { React, useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Searchbar } from "react-native-paper";
import InfoPartit from "./components/infoPartit/infoPartit";
import * as ScreenOrientation from "expo-screen-orientation";

const App = () => {
  
  const unaPossibleLlista = [
    { local: "Valencia", visitant: "Barcelona", hora: "20:30" },
    { local: "Levante", visitant: "Villarreal", hora: "20:30" },
    {
      local: "Elche",
      visitant: "Girona",
      hora: "20:30",
      estadi: "Estadi Municipal Toni Puchades, (Sueca)",
    },
  ];

  const [llistatPartits, actualitzaLlistaPartits] = useState(unaPossibleLlista);
  const [cercaPartit, setCercaPartit] = useState("");

  useEffect(() => {
    const unlockScreenOerientation = async () => {
      await ScreenOrientation.unlockAsync();
    };
    unlockScreenOerientation();
  }, []);

  useEffect(() => {
    cercaElPartitDunEquip(cercaPartit);
  }, [cercaPartit]);

  const cercaElPartitDunEquip = (lletresDunEquip)=>{
  if(lletresDunEquip==='') actualitzaLlistaPartits(unaPossibleLlista);
  else{
      const cerca = unaPossibleLlista.filter(
        (unPartit) =>
          unPartit.local.toLowerCase().includes(lletresDunEquip.toLowerCase()) ||
          unPartit.visitant.toLowerCase().includes(lletresDunEquip.toLowerCase())
      );
      actualitzaLlistaPartits(cerca);
      
    }
  }
  return (
    <View style={styles.container}>
      <View style={{ flex: 0.3, margin:'1%' }}>
        <Searchbar
          placeholder="Cercar un partit ..."
          onChangeText={setCercaPartit}
          onClearIconPress={()=>actualitzaLlistaPartits(unaPossibleLlista)}
          value={cercaPartit}
          mode="bar"
          style={{backgroundColor:"#d8fb59ff"}}
        />
      </View>
      <View style={{ flex: 4 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <Text style={styles.titol}>Llistat de partits:</Text>
          {llistatPartits.map((unPartit, index) => {
            return (
              <View style={styles.targetaPartit} key={unPartit.local + index}>
                <InfoPartit
                  local={unPartit.local}
                  visitant={unPartit.visitant}
                  hora={unPartit.hora}
                  estadi={unPartit.estadi}
                />
              </View>
            );
          })}
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    backgroundColor: "#fff",
  },
  titol: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
  },
    targetaPartit: {
    flex:0.25,
    minHeight:200,
  }
});
export default App;
