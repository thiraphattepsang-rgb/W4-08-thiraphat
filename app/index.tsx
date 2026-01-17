import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home(){
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")

    useEffect(() => {
        loadAnimal()
    }, [])

    async function saveAnimal(){
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
    }

    async function loadAnimal() {
        const a = await AsyncStorage.getItem("animal")
        setAnimalName(a!.toString())
        if (a === "") {
            setAnimalName("ยังไม่ได้บันทึก")
        }else{
            setAnimalName(a!)
        }
    }

    async function removeAnimal() {
        const a = await AsyncStorage.getItem("aniItne")
        setAnimalName("")
    }

    return(
        <View style={myStyles.container}>
            <Text>
                Animal : {animalName}
            </Text>

           <TextInput style={myStyles.input} value={value} onChangeText={setValue}/>

           <TouchableOpacity onPress={saveAnimal}>
            <Text>บันทึก</Text>
           </TouchableOpacity>

            <TouchableOpacity onPress={removeAnimal}> 
                <Text>ลบ</Text>
            </TouchableOpacity>
        </View>
        
    )
}

const myStyles = StyleSheet.create ({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        borderWidth:1,
        width:"80%"
    }
})