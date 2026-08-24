import colors from "../utils/colors";
import { MaterialIcons } from "@expo/vector-icons"; // Built into Expo
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DetailListItem = ({
  title,
  subtitle,
  icon,
  onPress,
}: DetailListItemProps) => {
  // Wrap in a button layout only if an onPress action is provided
  const ContainerComponent = onPress ? TouchableOpacity : View;

  return (
    <ContainerComponent style={styles.borderContainer} onPress={onPress}>
      <View style={styles.container}>
        {/* Optional Left Icon */}
        {icon && (
          <View style={styles.iconContainer}>
            <MaterialIcons name={icon} size={24} color='#333333' />
          </View>
        )}

        {/* Text Details */}
        <View style={styles.textContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {title}
          </Text>
          {subtitle && (
            <Text style={styles.subtitleText} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>

        {/* Optional Chevron for clickable rows (ideal for Options screen) */}
        {onPress && (
          <MaterialIcons name='chevron-right' size={20} color='#c7c7cc' />
        )}
      </View>
    </ContainerComponent>
  );
};

const styles = StyleSheet.create({
  borderContainer: {
    backgroundColor: "#ffffff",
    paddingLeft: 16, // Inset border look commonly seen in iOS lists
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingRight: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#c8c7cc",
  },
  iconContainer: {
    marginRight: 16,
    justifyContent: "center",
    alignItems: "center",
    width: 24,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  titleText: {
    fontSize: 16,
    color: "#000000",
    fontWeight: "bold",
  },
  subtitleText: {
    fontSize: 15,
    color: colors.blue,
    marginTop: 4,
  },
});

export default DetailListItem;
