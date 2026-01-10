import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Stretchings: undefined;
  StretchingDetail: { id: string };
};

export type StretchingPageNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Stretchings'
>;
