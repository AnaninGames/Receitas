import { StyleSheet, Text, View, TouchableOpacity} from "react-native"

export default function Home({navegar})
{
    return (
        <View style={styles.container}>
            <Text>
                Bem Vindo!
            </Text>

            <TouchableOpacity onPress={() => navegar('Receitas')}>
                <Text>Ver Receitas</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});