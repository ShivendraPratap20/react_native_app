import { View, StyleSheet, FlatList, Text, Pressable } from "react-native";
import { data } from "../constants/data";

const CategoryBar = ({ activeCategory, activeCatHandler})=>{
    return(
        <FlatList
            horizontal
            contentContainerStyle={styles.categoryContainer}
            showsHorizontalScrollIndicator={false}
            data={data.categoryData}
            renderItem={({item, index})=> <CategoryItem 
            isActive={activeCategory==item}
            activeCatHandler={activeCatHandler}
            title={item} index={index}/>
            }
        />
    )
};

const CategoryItem=({ title, index, isActive, activeCatHandler })=>{
    let color = isActive? 'rgb(217, 224, 164)' : 'black';
    let backgroundColor = isActive? 'rgb(25, 72, 95)' : 'white';

    return(
        <View style={[styles.categoryItem, {backgroundColor}]}>
           <Pressable onPress={()=>{activeCatHandler(isActive? null : title)}}>
             <Text style={{fontSize:15, color}}>{title}</Text>
           </Pressable>
        </View>
    )
};

const styles = StyleSheet.create({
    categoryContainer:{
        marginTop:10,
        padding:10,
        flexDirection:'row',
        gap:5
    },
    categoryItem:{
        fontSize:18,
        padding:10,
        borderColor:'rgb(25, 72, 95)',
        borderWidth:1,
        borderRadius:15,
    }
})

export default CategoryBar;