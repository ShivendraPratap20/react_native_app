import { Text, View, Image, StyleSheet, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Header = () => {
    const { top } = useSafeAreaInsets();
    const marginTop = top > 0 ? top + 10 : 30;
    return (
        <View style={[styles.header, {marginTop:marginTop}]}>
            <Image
                source={require("../assets/wallpaper.png")}
                style={{
                    width: 50,
                    height: 50
                }}
            />
            <Text style={styles.headerText}>My Wallpaper</Text>
        </View>
    )
};
const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        padding: 10,
        rowGap: 10,
        columnGap:10,
        alignItems:'center'
    },
    headerText:{
        fontSize:20,
        color:'rgb(25, 72, 95)'
    }
})

export default Header;