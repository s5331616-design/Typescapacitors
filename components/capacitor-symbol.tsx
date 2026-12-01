import Svg, { Line, Path, Text as SvgText } from "react-native-svg";

export function CapacitorSymbol({
  color = "#327A74",
  polarized = false,
  width = 74,
  height = 48,
}: {
  color?: string;
  polarized?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 100 60">
      <Line x1="5" y1="30" x2="43" y2="30" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="43" y1="13" x2="43" y2="47" stroke={color} strokeWidth="3" strokeLinecap="round" />
      {polarized ? (
        <Path d="M56 13 Q65 30 56 47" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      ) : (
        <Line x1="57" y1="13" x2="57" y2="47" stroke={color} strokeWidth="3" strokeLinecap="round" />
      )}
      <Line x1="57" y1="30" x2="95" y2="30" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {polarized ? (
        <SvgText x="72" y="16" fill={color} fontSize="12" fontWeight="700">+</SvgText>
      ) : null}
    </Svg>
  );
}
