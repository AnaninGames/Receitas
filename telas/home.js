import { StyleSheet, Text, View, TouchableOpacity} from "react-native"

export default function Home({navegar})
{
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem Vindo!</Text>
        
        <View> 
            <TouchableOpacity style={styles.button} onPress={() => navegar('Receitas')}>
                <Text style={styles.textButton}>Ver Receitas</Text>
            </TouchableOpacity>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    },
    button: {
      backgroundColor: '#00FFFF',
      padding: 15,
      borderRadius: 10,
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