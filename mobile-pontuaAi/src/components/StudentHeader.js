import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Image
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';

const TABS = [
  { name: 'Matérias', screen: 'Materias' },
  { name: 'Conteúdos', screen: 'Conteudo' },
  { name: 'Prova', screen: 'Prova' },
  { name: 'Redação', screen: 'Redacao' },
  { name: 'Histórico', screen: 'Historico' },
  { name: 'Conta', screen: 'ContaAluno' },
];

export default function StudentHeader({ navigation }) {
  const { colors } = useTheme();
  const route = useRoute();
  const active = route?.name;

  return (
    <View style={[styles.header, { backgroundColor: colors.cardBg, borderBottomColor: colors.borderColor }]}>
      <Image source={require('../../assets/cabeca-header.png')} style={styles.headerLogo} resizeMode="contain" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContent}
      >
        {TABS.map((tab) => {
          const isActive = active === tab.screen;
          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.headerTab, isActive && { borderBottomColor: colors.primary }]}
              onPress={() => navigation.navigate(tab.screen)}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: isActive ? colors.primary : colors.textGray,
                    fontWeight: isActive ? '700' : '500',
                  },
                ]}
              >
                {tab.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 30,
    minHeight: 44,
    borderBottomWidth: 1,
    marginTop: 20,
  },
  headerLogo: { width: 24, height: 24, marginRight: 6 },
  tabsScroll: { flex: 1 },
  tabsContent: { alignItems: 'center' },
  headerTab: {
    fontSize: 14,
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: { fontSize: 20 },
});
