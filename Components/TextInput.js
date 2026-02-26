import { TextInput , StyleSheet  , Text}  from "react-native"


const CustomTextInput =(Textplaceholder)=> {
    return (
        <TextInput style={styles.input} placeholder= {Textplaceholder}>
            <Text>Hola</Text>
        </TextInput>
    )
}

export default CustomTextInput ; 


const styles = StyleSheet.create ({

     input: {
    marginTop: 16,
    marginBottom: 10,
    borderRadius: 10,
    height: 50,
    padding: 15,
    backgroundColor: "#E5E7EB",
  },
})