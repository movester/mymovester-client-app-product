import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/style';
import { labeItemType } from '../screens/StretchingPage';

interface Props {
  labelItems: labeItemType[];
  selectedItem: labeItemType;
  setSelectedItem: (item: labeItemType) => void;
}

/**
 * 카테고리 버튼
 * @param labelItems 카테고리 버튼 라벨 아이템
 * @param selectedItem 선택된 카테고리 버튼 아이템
 * @param setSelectedItem 선택된 카테고리 버튼 아이템 설정
 * @returns 카테고리 버튼
 */
export default function CategoryButton({ labelItems, selectedItem, setSelectedItem }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.buttonGroup}>
        {labelItems.map((item) => {
          const isSelected = selectedItem.labelId === item.labelId;
          return (
            <Pressable
              key={`category-button-${item.labelId}`}
              onPress={() => setSelectedItem(item)}
              style={[
                styles.button,
                isSelected && styles.selectedButton,
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  isSelected && styles.selectedButtonText,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  buttonGroup: {
    flexDirection: 'row',
    backgroundColor: colors.f000,
    borderRadius: 8,
    overflow: 'hidden',
    gap: 8,
    padding: 4,
  },
  button: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 16,
  },
  selectedButton: {
    backgroundColor: colors.softPrimaryColor,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.vividPrimaryColor,
  },
  selectedButtonText: {
    color: colors.f000,
  },
});
