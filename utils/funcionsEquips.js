
import * as file from '../assets/dades/dades.json' with { type: "json" };
const dades = file.default.equips;//dades és un array d'equips, ara

// A partir d'un nom d'un equip, obtinc l'objecte d'eixe equip amb totes les dades.
const getObjEquip = (nomEquip)=> {
    const trobat = dades.filter((unEquip)=> unEquip.strTeam===nomEquip);
    return trobat[0]; //tornem el 1r element de l'array trobat
}

//a partir d'un obj amb les dades d'un equip, obtinc la imatge (strTeamShort+"png")
const getFileNameImatgeEscut = (unEquipObj)=>{
    return (unEquipObj.strTeamShort+".png").toLocaleLowerCase();
}

//obtinc l'any de fundació (intFormedYear)
const getAnyFundacio = (unEquipObj)=>{
    return (unEquipObj.intFormedYear);
}

//obtinc l'any de fundació (intFormedYear)
const getNomEstadi = (unEquipObj)=>{
    return (unEquipObj.strStadium);
}

//obtinc el nom de l'equip (strTeam)
const getNomEquip = (unEquipObj)=>{
    return (unEquipObj.strTeam);
}
//obtinc la fitxa de l'equip
const getFitxaEquip = (unEquipObj)=>{
    return (
        {   nom: getNomEquip(unEquipObj),
            imatgeEscut: getFileNameImatgeEscut(unEquipObj),
            anyFundacio: getAnyFundacio(unEquipObj),
            estadi: getNomEstadi(unEquipObj)
        }
    );
}

const equipACercar = 'Girona';
//getObjEquip(equipACercar);
console.log(getFitxaEquip(getObjEquip(equipACercar)));
