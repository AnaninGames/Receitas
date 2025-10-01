import { StyleSheet, Text, View } from 'react-native';
import Home from './telas/home';
import Receitas from './telas/receitas';
import { useState } from 'react';

export default function App() {
  const [navegacao, setNavegacao] = useState('Home');

  const navegar = (tela)  =>{
    setNavegacao(tela);
  }

  const renderizacao = () => {
    switch(navegacao){
      case 'Home':
       return <Home navegar={navegar}></Home>
      case 'Receitas':
       return <Receitas navegar={navegar}></Receitas>
      default:
     <Text> Pagina não encontrada 404.</Text>
      break;
    }
  }

  return (
    <View style={styles.container}>
      {renderizacao()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0025',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
