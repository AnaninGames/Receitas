import { useState } from "react"
import {StyleSheet, View, Text, TouchableOpacity, ScrollView, Image } from "react-native"
import AdicionarReceitas from "../componentes/AdicionarReceitas";

export default function Receitas({navegar}){
  const [view, setView] = useState('lista');
  const [Lreceitas, setLReceitas] = useState([]);
  

    return(
        <View style={styles.container}> 
        <ScrollView>
          <View>
            <TouchableOpacity style={styles.img} onPress={() => navegar('Home')}>
             <Image source={require('../assets/Back_Arrow.png')}/>
            </TouchableOpacity>

            <Text style={styles.title}>RECEITAS</Text>
          </View>

            
          {(view === 'lista') ? (
            <View>
              
             <TouchableOpacity style={styles.button} onPress={() => setView('formulario')}>
             <Text style={styles.textButton}>Adicionar Receita</Text>
             </TouchableOpacity>
              {(Lreceitas.length === 0) ? (
              <Text>Nenhuma receita cadastrada!</Text>
              ) : (
                <View></View>
              )}
              </View>
           ) : (
               <View>
                <AdicionarReceitas />
               </View>
           )}

        </ScrollView>
        </View>


    )
  }


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#00FFFF',
    padding: 15,
    borderRadius: 10,
  },
  img: {
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:
  {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 20,
      color: '#000',
      textAlign: 'center'
  },
  textButton: {
      backgroundColor: '#00FFFF',
  },
})