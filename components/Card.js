import {View, Text, Image} from 'react-native';


export default function Card({imgData}){
    return(
        <View>
            <Image
                source={require('../assets/pexels.jpg')}
                style={{
                    width:'100%',
                    height:80
                }}
            />
            <Text>{imgData.title}</Text>
        </View>
    )
}