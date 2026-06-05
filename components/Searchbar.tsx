import {TextInput, View} from "react-native";

type SearchBarProps = {
  value: string;
  onChange: (text: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
    return (
    <View style={{ padding: 10 }}>
        <TextInput
            placeholder="Search games..."
            value={value}
            onChangeText={onChange}
            style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                margin : 10,
            }}
        />
    </View>
);
}