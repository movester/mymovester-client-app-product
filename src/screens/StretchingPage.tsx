import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import { apiFetchGetStretchings } from '../apis/stretching.api';
import { StretchingItem } from '../types/model/stretching';
import DetailThumbnailItem from './DetailThumbnailItem';
import CategoryButton from '../components/CategoryButton';
import { StretchingEffectType, StretchingListOrderFilter, StretchingMainCategoryType, StretchingSubCategoryType } from '../constants/types';
import { IComboBoxType, ICategoryIconBoxType, LIST_ORDER_CATEGORY } from '../constants';
import StretchingCategoryMenu from '../components/StretchingCategoryMenu';
import { STRETCHING_TOTAL_CATEGORY, EFFECT_CATEGORY } from '../constants';
import { colors } from '../constants/style';

const PAGE_SIZE = 10;

export type labeItemType = { label: string; labelId: string };

export default function StretchingPage() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const labelItems = [
    { label: '타겟 부위', labelId: 'sections' },
    { label: '효과', labelId: 'effects' },
  ];

  const [page, setPage] = useState(1);
  const [isFetching, setIsFetching] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);

  const [selectedCategoryButtonItem, setSelectedCategoryButtonItem] = useState<labeItemType>(labelItems[0]);
  const [stretchings, setStretchings] = useState<StretchingItem[]>([]);
  const [listOrder, setListOrder] = useState<IComboBoxType<StretchingListOrderFilter>>(LIST_ORDER_CATEGORY[0]);
  const [selectedCategoryItem, setSelectedCategoryItem] = useState<ICategoryIconBoxType<StretchingMainCategoryType | StretchingSubCategoryType> | null>(null);
  const [selectedEffectItem, setSelectedEffectItem] = useState<ICategoryIconBoxType<StretchingEffectType> | null>(null);

  const loadMoreStretchings = async (targetPage: number) => {
    try {
      setIsFetching(true);
      const apiResponse = await apiFetchGetStretchings(targetPage, PAGE_SIZE);
      const newList = apiResponse.stretchingList;

      if (newList.length < PAGE_SIZE) {
        setHasNextPage(false);
      }

      setStretchings((prev) => [...prev, ...newList]);
      setPage(targetPage + 1);
    } catch (e) {
      console.error('API 호출 실패:', e);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    loadMoreStretchings(1);
    setSelectedCategoryItem(null);
    setSelectedEffectItem(null);
    setListOrder(LIST_ORDER_CATEGORY[0]);
  }, [selectedCategoryButtonItem]);

  const handleLoadMore = () => {
    if (!isFetching && hasNextPage) {
      loadMoreStretchings(page);
    }
  };

  const renderItem = ({ item }: { item: StretchingItem }) => (
    <DetailThumbnailItem
      stretchingItem={item}
      onPress={(id) => {
        navigation.navigate('StretchingDetail', { id });
      }}
    />
  );

  const renderCategoryItem = ({ item: categoryItem }: {
    item: ICategoryIconBoxType<
      StretchingMainCategoryType | StretchingSubCategoryType | StretchingEffectType
    >
  }) => {
    const isSection = selectedCategoryButtonItem.labelId === 'sections';
    return (
      <StretchingCategoryMenu
        // key={`category-item-id-${categoryItem.id}`}
        menuItem={categoryItem}
        isSelected={
          isSection
            ? categoryItem.id === selectedCategoryItem?.id
            : categoryItem.id === selectedEffectItem?.id
        }
        setSelectedItem={
          isSection
            ? (item) => setSelectedCategoryItem(item as ICategoryIconBoxType<StretchingMainCategoryType | StretchingSubCategoryType>)
            : (item) => setSelectedEffectItem(item as ICategoryIconBoxType<StretchingEffectType>)
        }
        setListOrder={setListOrder}
      />
    );
  };

  return (
    <SafeAreaView style={styles.page}>
      {/* 카테고리 버튼 */}
      <CategoryButton
        labelItems={labelItems}
        selectedItem={selectedCategoryButtonItem}
        setSelectedItem={setSelectedCategoryButtonItem}
      />

      {/* 카테고리 목록 */}
      <View style={styles.categoryContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={
            selectedCategoryButtonItem.labelId === 'sections'
              ? STRETCHING_TOTAL_CATEGORY
              : EFFECT_CATEGORY
          }
          renderItem={renderCategoryItem}
          keyExtractor={(item) => `category-item-id-${item.id}`}
          contentContainerStyle={styles.categoryList}
        />
      </View>

      {/* 콘텐츠 영역 */}
      <View style={styles.contentBox}>
        {/* 정렬 옵션 */}
        <View style={styles.orderContainer}>
          <View style={styles.orderBox}>
            {LIST_ORDER_CATEGORY.map((item) => (
              <Pressable
                key={`order-${item.id}`}
                style={[
                  styles.orderItem,
                  listOrder.id === item.id && styles.orderItemSelected,
                ]}
                onPress={() => setListOrder(item)}
              >
                <Text
                  style={[
                    styles.orderItemText,
                    listOrder.id === item.id && styles.orderItemTextSelected,
                  ]}
                >
                  {item.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* 스트레칭 목록 */}
        <FlatList
          data={stretchings}
          renderItem={renderItem}
          keyExtractor={(item) => `stretching-${item.id}`}
          numColumns={2}
          columnWrapperStyle={styles.row}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetching ? <ActivityIndicator size="small" color="#999" /> : null
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
  },
  labelSelector: {
    flexDirection: 'row',
    marginBottom: 16,
    justifyContent: 'center',
    gap: 8,
  },
  labelButton: {
    padding: 8,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#ccc',
  },
  selectedButton: {
    backgroundColor: '#eee',
    borderColor: '#333',
  },
  labelText: {
    fontSize: 16,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  itemBox: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 4,
  },
  categoryContainer: {
    width: '100%',
  },
  categoryList: {
    paddingHorizontal: 16,
    gap: 16,
    paddingVertical: 8,
  },
  contentBox: {
    flex: 1,
    backgroundColor: colors.f000,
    borderRadius: 8,
    padding: 16,
  },
  orderContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  orderBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 32,
  },
  orderItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: colors.f000,
    borderWidth: 1,
    borderColor: colors.g000,
  },
  orderItemSelected: {
    backgroundColor: colors.softPrimaryColor,
    borderColor: colors.softPrimaryColor,
  },
  orderItemText: {
    fontSize: 12,
    color: colors.vividPrimaryColor,
    fontWeight: '500',
  },
  orderItemTextSelected: {
    color: colors.f000,
  },
});
