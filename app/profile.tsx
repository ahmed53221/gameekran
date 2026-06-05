import {Text, View} from "react-native";

export default function ProfileScreen() {
    return (
        <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
            <View style={{padding: 20, backgroundColor: "#1e1e1e"}}>
            <Text style={{color: "gray", fontSize: 70}}>This is your profile page.</Text>

            <Text style={{color: "lightgray", fontSize: 16, marginTop: 10}}>
                name and surname, email, favorite games, etc.
            </Text>
        
            <Text style={{color: "lightgray", fontSize: 16, marginTop: 10}}>
                Softvare development 
            </Text>

            
        </View>
        <View style={{padding: 20, backgroundColor: "#1e1e1e", marginTop: 20}}>
            <Text style={{color: "gray", fontSize: 18}}>Favorite Game: Cs2</Text>

            <Text style={{color: "lightgray", fontSize: 16, marginTop: 10}}>
                Games rated: 10
            </Text>

            <Text style={{color: "lightgray", fontSize: 16, marginTop: 10}}>
                Favorite genre: Shooter
            </Text>
            <Text style={{color: "lightgray", fontSize: 16, marginTop: 10}}>
                Experience: React Native, React, 
            </Text>
        </View>
        </View>
    );
}
