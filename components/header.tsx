import {Text, View, StyleSheet} from "react-native";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
    return (
    <View style={{padding: 20, backgroundColor: "#1e1e1e"}}>
        <Text style={{color: "white", fontSize: 24, fontWeight: "bold"}}>
            {title}
        </Text>
    </View>
);
}