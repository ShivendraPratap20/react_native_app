import { Text, View, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState, useEffect } from "react";
import { api_call } from "../api";
import { Feather } from '@react-native-vector-icons/feather';

const WCardHolder = ({ category }) => {

    const [imgData, setImgData] = useState(null);

     useEffect(()=>{
        fetchImages();
      }, []);
    
      const fetchImages = async ()=>{
        const res = await api_call(`per_page=5&category=${category}`);
        setImgData(res.data.hits);
      }

    if (!imgData) return <Text>Loading...</Text>
    else return (
        <View style={styles.container}>
            <Text style={styles.titleStyle}>{category}</Text>
            <FlatList
                horizontal
                contentContainerStyle={styles.lstContainer}
                showsHorizontalScrollIndicator={false}
                data={imgData}
                renderItem={({ item, index }) =>
                        <WCard
                            item={item}
                        />
                }
            />
        </View>
    );
};

const WCard = ({ item }) => {
    const navigation = useNavigation();

    const handlePress=()=>{
      navigation.navigate('WalDetails', {wallpaper: item});
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
        >
            <View style={styles.wCard}>
            <Image
                source={{ uri: item.webformatURL }}
                style={{ width: 152, height: 295 }}

            />
            <View style={styles.txtCont}>
                <Text style={styles.name}>{item.tags.split(",")[0]}</Text>
                <Text><Feather name='heart' size={20} color={'rgb(25, 72, 95)'} /> {item.likes}</Text>
                <Text><Feather name='user' size={20} color={'rgb(25, 72, 95)'} /> {item.user}</Text>
            </View>
        </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        gap:5,
        marginBottom:10
    },
    titleStyle: {
        fontSize: 24
    },
    lstContainer: {
        flexDirection: 'row',
        gap: 10
    },
    wCard: {
        backgroundColor: 'whitesmoke'
    },
    name:{
        fontSize:16,
        color:'rgb(25, 72, 95)'
    },
    txtCont:{
        padding:5
    }
})

export default WCardHolder;

export {WCard}