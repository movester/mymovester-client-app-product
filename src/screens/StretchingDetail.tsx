import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import { STRETCHING_MAIN_CATEGORY_TEXT, STRETCHING_EFFECT_TEXT } from '../constants/text';
import { apiFetchStretchingDetail } from '../apis/stretching.api';

type StretchingDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'StretchingDetail'>;
type StretchingDetailScreenRouteProp = RouteProp<RootStackParamList, 'StretchingDetail'>;

export default function StretchingDetailScreen() {
  const route = useRoute<StretchingDetailScreenRouteProp>();
  const navigation = useNavigation<StretchingDetailScreenNavigationProp>();
  const { id } = route.params;

  const [data, setData] = useState<any>(null);
  const [likeButtonClicked, setLikeButtonClicked] = useState(false);
  const [loading, setLoading] = useState(true);
  const isLoggined = true; // 추후 실제 상태로 대체 필요
//   const accessToken = '';  // 로그인 구현 시 토큰 적용

//   const { mutate: handleLikeStretching } = useLikeStretching(id);
//   const { mutate: handleDislikeStretching } = useDislikeStretching(id);

//   const likeDebounce = debounce(() => {
//     if (likeButtonClicked) {
//       handleDislikeStretching(accessToken);
//     } else {
//       handleLikeStretching(accessToken);
//     }
//   }, 500);

  const handleOnClickLikeButton = () => {
    if (isLoggined) {
      setLikeButtonClicked(prev => !prev);
    //   likeDebounce();
    } else {
      Alert.alert(
        '로그인이 필요합니다',
        '로그인 페이지로 이동하시겠습니까?',
        [
          {
            text: '취소',
            style: 'cancel',
          },
          {
            text: '확인',
            onPress: () => navigation.navigate('Login' as never), // Login 스크린 존재 가정
          },
        ]
      );
    }
  };

  const fetchDetail = useCallback(async () => {
    try {
      const result = await apiFetchStretchingDetail(id);
      console.log(result);
      setData(result);
    } catch (err) {
      console.error('상세 데이터 조회 실패:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    console.log('?????????');
    fetchDetail();
  }, [fetchDetail]);

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 100 }} />;
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text>데이터가 없습니다.</Text>
      </View>
    );
  }


  return (
    <ScrollView style={styles.container}>
      {/* 썸네일 */}
      {data.imageList?.[0] && (
        <Image source={{ uri: data.imageList[0] }} style={styles.thumbnail} />
      )}

      {/* 제목 */}
      <Text style={styles.title}>{data.title}</Text>

      {/* 카테고리 + 대표 효과 */}
      <Text style={styles.description}>
        {STRETCHING_MAIN_CATEGORY_TEXT[data.mainCategory as keyof typeof STRETCHING_MAIN_CATEGORY_TEXT]}
        {STRETCHING_EFFECT_TEXT[data.effectList?.[0] as keyof typeof STRETCHING_EFFECT_TEXT]}
      </Text>

      {/* 효과 리스트 */}
      <View style={styles.effectContainer}>
        {data.effectList.map((effect: string) => (
          <View key={effect} style={styles.effectTag}>
            <Text style={styles.effectText}>
              {STRETCHING_EFFECT_TEXT[effect as keyof typeof STRETCHING_EFFECT_TEXT]}
            </Text>
          </View>
        ))}
      </View>

      {/* 좋아요 버튼 */}
      <TouchableOpacity style={styles.likeButton} onPress={handleOnClickLikeButton}>
        <Text style={styles.likeText}>
          {likeButtonClicked ? '❤️ 좋아요 취소' : '🤍 좋아요'}
        </Text>
      </TouchableOpacity>

      {/* 설명 */}
      <Text style={styles.sectionTitle}>설명</Text>
      <Text style={styles.descriptionText}>{data.description || '설명 없음'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  thumbnail: { width: '100%', height: 220, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 8 },
  effectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  effectTag: {
    backgroundColor: '#eef2ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  effectText: { fontSize: 14, color: '#334' },
  likeButton: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
  },
  likeText: { textAlign: 'center', fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 16, marginBottom: 6 },
  descriptionText: { fontSize: 15, lineHeight: 22 },
  videoButton: {
    backgroundColor: '#222',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 16,
  },
  videoButtonText: { color: '#fff', textAlign: 'center', fontSize: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

