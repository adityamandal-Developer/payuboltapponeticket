import { View } from "react-native";
import Svg, { Line } from "react-native-svg";

export const DottedLine = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",   // horizontally center
        justifyContent: "center", // vertically center (optional)
      }}
    >
      <Svg height="100%" width="2"> 
        <Line
          x1="1"
          y1="0"
          x2="1"
          y2="100%"
          stroke="#999"
          strokeWidth="2"
          strokeDasharray="2,4"
        />
      </Svg>
    </View>
  );
};