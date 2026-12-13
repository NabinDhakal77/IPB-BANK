import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";

// A layered sunset with the keep and rooftops on the eastern ridge.
export default React.memo(function Landscape({ cover = false, scene = "sunset" }) {
  const night = scene === "night";
  const dawn = scene === "dawn";
  const card = scene === "card";
  const prefix = React.useId().replace(/[^a-zA-Z0-9]/g, "") + "sky";
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      <Svg width="100%" height="100%" viewBox="0 0 400 230" preserveAspectRatio="none">
        <Defs>
          {card ? (
            <LinearGradient id={prefix} x1="0%" y1="75%" x2="95%" y2="10%">
              <Stop offset="0" stopColor="#272654" />
              <Stop offset=".45" stopColor="#433898" />
              <Stop offset=".82" stopColor="#7460d4" />
              <Stop offset="1" stopColor="#9988ef" />
            </LinearGradient>
          ) : (
            <LinearGradient id={prefix} x1="0%" y1="0%" x2="95%" y2="65%">
              <Stop offset="0" stopColor="#41448f" />
              <Stop offset=".39" stopColor={night ? "#3e3a8b" : dawn ? "#7965bb" : "#6556b1"} />
              <Stop offset=".74" stopColor={night ? "#6567ba" : dawn ? "#d18a98" : "#ac82b9"} />
              <Stop offset="1" stopColor={night ? "#baa3ff" : dawn ? "#ffdc90" : "#ffd09d"} />
            </LinearGradient>
          )}
          <LinearGradient id={prefix + "shade"} x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0" stopColor="#262952" stopOpacity=".84" />
            <Stop offset=".48" stopColor="#333579" stopOpacity=".56" />
            <Stop offset=".74" stopColor="#383263" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect width="400" height="230" fill={"url(#" + prefix + ")"} />
        {night ? (
          <G fill="#fff3cd">
            <Circle cx="300" cy="81" r="43" fill="#dfceff" opacity=".14" />
            <Path d="M302 52A29 29 0 1 0 326 94A29 29 0 0 1 302 52Z" />
            {[
              [215, 78],
              [262, 49],
              [366, 59],
              [319, 74],
              [175, 65],
              [246, 91],
              [382, 86],
            ].map(([x, y]) => (
              <Path
                key={x}
                transform={"translate(" + x + " " + y + ")"}
                d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"
              />
            ))}
          </G>
        ) : (
          <G transform={dawn ? "translate(-20 12)" : "translate(0 0)"}>
            <Circle cx="310" cy="92" r="63" fill="#ffce96" opacity=".11" />
            <Circle cx="310" cy="92" r="49" fill="#ffe999" opacity=".14" />
            <Circle cx="310" cy="92" r="35" fill="#ffdc99" />
            <Path
              fill="#fff0cf"
              opacity=".43"
              d="M253 95h49l-18 2h-49zM320 66h42l16 2h-52zM282 103h65l-25 2h-54z"
            />
            <Path
              stroke="#403769"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              d="M245 60q5 -1 8 4q1 -6 7 -8 M264 48q4 0 6 3q2 -5 5 -5 M228 57q3 0 5 2q2 -4 5 -4"
            />
          </G>
        )}
        <Path
          fill={card ? "#8172cf" : night ? "#7853bc" : "#9975aa"}
          d="M0 164L75 130 102 139 175 93 231 127 262 116 295 130 348 106 400 91V230H0Z"
        />
        <Path
          fill={card ? "#6a5bb5" : night ? "#623ba8" : "#73599a"}
          d="M0 148L58 125 135 159 213 126 237 135 271 127 325 145 400 111V230H0Z"
        />
        <G fill={night ? "#36145e" : "#40396d"}>
          <Path d="M283 145v-14h7v4h5v-4h6v5h6v-10h8v4h6v-5h7v-10h32v4h8v-4h6v4h7v-6h8v9l11-2v58H280z" />
          <Path d="M324 130V86h-2V75h5v5h5v-5h5v5h6v-5h5v5h5v-5h5v11h-2v46z" />
          <Path fill={night ? "#542887" : "#67518c"} d="M324 88h15v39h-15z" />
          <Path
            fill="#ffcf8f"
            d="M329 96h3v7h-3zM345 95h3v7h-3zM345 111h3v7h-3zM329 112h3v6h-3zM362 128h3v6h-3zM313 134h3v5h-3z"
          />
          <Path d="M339 78V59h1v19zM340 59l15 4-15 4z" />
        </G>
        <Path fill="#585195" d="M0 176Q86 116 182 166Q225 181 291 145Q342 136 400 118V230H0Z" />
        <G fill="#47417e">
          {[245, 260, 276, 302, 367, 382].map((x, i) => (
            <Path
              key={x}
              transform={"translate(" + x + " " + (164 - i * 6) + ")"}
              d="M0 8Q-7 -4 0 -29Q7 -4 0 8Z"
            />
          ))}
          <Path d="M0 148Q86 185 157 166T306 158Q362 162 400 126V230H0Z" />
        </G>
        <Path fill="#373470" d="M0 211Q112 160 214 188T400 159V230H0Z" />
        {!cover && <Rect width="400" height="230" fill={"url(#" + prefix + "shade)"} />}
      </Svg>
    </View>
  );
});
