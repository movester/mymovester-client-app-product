import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/style';
import {
  ICategoryIconBoxType,
  IComboBoxType,
  LIST_ORDER_CATEGORY,
} from '../constants';
import {
  StretchingEffectType,
  StretchingListOrderFilter,
  StretchingMainCategoryType,
  StretchingSubCategoryType,
} from '../constants/types';

interface Props {
  menuItem: ICategoryIconBoxType<
    | StretchingMainCategoryType
    | StretchingSubCategoryType
    | StretchingEffectType
  >;
  isSelected: boolean;
  setSelectedItem: (
    item: ICategoryIconBoxType<
      | StretchingMainCategoryType
      | StretchingSubCategoryType
      | StretchingEffectType
    >
  ) => void;
  setListOrder: (item: IComboBoxType<StretchingListOrderFilter>) => void;
}

export default function StretchingCategoryMenu({
  menuItem,
  isSelected,
  setSelectedItem,
  setListOrder,
}: Props) {
  const handlePress = () => {
    setSelectedItem(menuItem);
    setListOrder(LIST_ORDER_CATEGORY[0]);
  };

  return (
    <Pressable
      style={({pressed}) => [
        styles.container,
        pressed && {opacity: 0.8},
      ]}
      onPress={handlePress}
    >
      <View style={styles.content}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isSelected ? '#A6A0D2' : colors.f300 },
          ]}
        >
          <Image
            source={{ uri: menuItem.img }}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>
        <Text
          style={[
            styles.text,
            isSelected ? styles.selectedText : styles.normalText,
          ]}
        >
          {menuItem.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    opacity: 1,
  },
  content: {
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 4,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5, // Android 그림자
  },
  icon: {
    width: 40,
    height: 40,
  },
  text: {
    textAlign: 'center',
  },
  selectedText: {
    fontWeight: '600',
  },
  normalText: {
    fontWeight: '400',
  },
});
