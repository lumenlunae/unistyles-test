import { Text, View } from "react-native";
import { StyleSheet, mq } from "react-native-unistyles";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Testing Unistyles Media Queries</Text>
      <Text style={styles.text}>Screen height breakpoint test:</Text>
      <Text style={styles.text}>
        Blue = default (medium+), Red = short (0-medium)
      </Text>
      <Text style={styles.breakpointTest}>
        Screen width breakpoint test. Should be at least white text on green
        background.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => {
  const shortScreen = mq.only.height(0, "short");
  const defaultScreen = mq.only.height("short");

  const narrowScreen = mq.only.width(0, "sm");
  const defaultWidth = mq.only.width("sm");
  console.log({
    size: rt.screen,
    breakpoint: rt.breakpoint,
    shortScreen,
    defaultScreen,
    narrowScreen,
    defaultWidth,
  });
  return {
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: {
        [shortScreen]: "red",
        [defaultScreen]: "blue",
      },
    },
    text: {
      color: {
        [narrowScreen]: "black",
        [defaultWidth]: "white",
      },
      fontSize: 18,
      textAlign: "center",
    },
    breakpointTest: {
      padding: 10,
      color: {
        xs: "black",
        sm: "white",
        md: "yellow",
      },
      textAlign: "center",
      backgroundColor: {
        xs: "yellow",
        sm: "green",
        md: "purple",
      },
    },
  };
});
