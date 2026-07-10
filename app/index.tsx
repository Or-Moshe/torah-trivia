import { router } from "expo-router";
import { Text, View } from "react-native";
import Card from "./components/Card";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        title="Daily Torah Learning"
        description="Learn one short topic every day."
        onPress={() => {
          console.log("Card pressed");
          router.push("/trivia-question" as any);
        }}
      />

      <Card title="Parashat Hashavua">
        <Text>This week's summary will appear here.</Text>
      </Card>
    </View>
    
  );
}
