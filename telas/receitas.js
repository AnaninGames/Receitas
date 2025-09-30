import {StyleSheet, View, Text, TouchableOpacity } from "react-native"

export default function Receitas({navegar}){
    return(
        <View style={styles.container}> 
            <Text>RECEITAS</Text>

        <View style={styles.botao}> 
        <TouchableOpacity onPress={() => navegar('Home')}>
        <Text>Home</Text>
        </TouchableOpacity>
        </View>
        </View>
    )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao: {
    backgroundColor: '#00FFFF',
    height: "5%",
    width: "105%",
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '10%',
    borderColor: '#006400',
  }
});