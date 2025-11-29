import { useState } from 'react';
import { View, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@react-native-vector-icons/feather';
import ImgComp from './ImgComp';
import CategoryBar from './CategoryBar';
import WCardHolder from './WCardHolder';

const Home = (props) => {
  const { top } = useSafeAreaInsets();
  const paddingTop = top > 0 ? top + 10 : 30;
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTxt, setSearchTxt] = useState(null);

  const activeCatHandler = (cat)=>{
    setActiveCategory(cat);
  } 


  const onSearch = ()=>{
    if(searchTxt)
    props.navigation.navigate('Search', {searchTxt});
  };

  return (
    <View style={[styles.container, { paddingTop }]}>

      <View style={styles.searchBar}>
        <TextInput style={styles.searchText} placeholder='Search your wallpaper' onChangeText={(value)=>{setSearchTxt(value)}} value={searchTxt}/>
        <Pressable style={styles.searchIcon} onPress={onSearch}>
          <Feather name='search' size={20} color={'rgb(217, 224, 164)'} />
        </Pressable>
      </View>
      <ImgComp />
      <View>
        <CategoryBar activeCategory={activeCategory} activeCatHandler={activeCatHandler}/>
      </View>
     
     <ScrollView 
      style={{marginBottom:300}}>
        <WCardHolder category={'computer'}/>
        <WCardHolder category={'buildings'}/>
        <WCardHolder category={'nature'}/>
     </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 10
  },
  searchBar: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: 'whitesmoke',
    borderRadius: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    color: 'grey',
    elevation: 10,
  },
  searchIcon: {
    width: 35,
    height: 35,
    backgroundColor: 'rgb(25, 72, 95)',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },
  test:{
    width:152,
    height:295,
    backgroundColor:'green'
  }
})

export default Home;