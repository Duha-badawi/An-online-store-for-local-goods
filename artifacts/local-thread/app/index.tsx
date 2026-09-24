import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavorites } from '@/context/FavoritesContext';
import { cities, garmentTypes, Product, productImages, products } from '@/data/catalog';
import { useColors } from '@/hooks/useColors';

function FilterRow({ values, active, onChange }: { values: string[]; active: string; onChange: (value: string) => void }) {
  const colors = useColors();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillRow}>
      {values.map((value) => {
        const selected = value === active;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={value}
            onPress={() => onChange(value)}
            style={({ pressed }) => [
              styles.pill,
              { borderColor: colors.border, backgroundColor: selected ? colors.foreground : colors.background },
              pressed && styles.pressed,
            ]}
            testID={`filter-${value.toLowerCase().replace(' ', '-')}`}
          >
            <Text style={[styles.pillText, { color: selected ? colors.background : colors.mutedForeground }]}>{value}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function ProductCard({ item, onOpen }: { item: Product; onOpen: (item: Product) => void }) {
  const colors = useColors();
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(item.id);
  return (
    <View style={styles.card}>
      <Pressable onPress={() => onOpen(item)} style={({ pressed }) => [styles.photoWrap, { backgroundColor: colors.secondary }, pressed && styles.photoPressed]}>
        <Image source={productImages[item.image]} style={styles.photo} contentFit="cover" transition={220} />
        <View style={[styles.cityTag, { backgroundColor: colors.paperOverlay }]}>
          <Text style={[styles.meta, { color: colors.foreground }]}>{item.city}</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityLabel={saved ? `Remove ${item.name} from saved` : `Save ${item.name}`}
        hitSlop={8}
        onPress={() => toggleFavorite(item.id)}
        style={({ pressed }) => [styles.heart, { backgroundColor: colors.paperOverlay }, pressed && styles.pressed]}
      >
        <Feather name="heart" size={17} color={saved ? colors.primary : colors.foreground} fill={saved ? colors.primary : 'transparent'} />
      </Pressable>
      <Pressable onPress={() => onOpen(item)} style={({ pressed }) => [styles.productCopy, pressed && styles.pressed]}>
        <Text numberOfLines={2} style={[styles.productName, { color: colors.foreground }]}>{item.name}</Text>
        <Text numberOfLines={2} style={[styles.productNote, { color: colors.mutedForeground }]}>{item.brand} · {item.note}</Text>
        <Text style={[styles.garment, { color: colors.primary }]}>{item.type}</Text>
      </Pressable>
    </View>
  );
}

function ProductDetail({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();
  if (!product) return null;
  const saved = isFavorite(product.id);
  return (
    <Modal animationType="slide" visible transparent={false} onRequestClose={onClose}>
      <View style={[styles.modal, { backgroundColor: colors.background, paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 18) }]}>
        <Pressable accessibilityLabel="Close details" onPress={onClose} hitSlop={12} style={styles.close}>
          <Feather name="x" size={24} color={colors.foreground} />
        </Pressable>
        <ScrollView contentContainerStyle={styles.modalScroll} showsVerticalScrollIndicator={false}>
          <Image source={productImages[product.image]} style={[styles.detailImage, { backgroundColor: colors.secondary }]} contentFit="cover" transition={220} />
          <View style={styles.detailCopy}>
            <Text style={[styles.detailMeta, { color: colors.primary }]}>{product.city} · {product.type}</Text>
            <Text style={[styles.detailTitle, { color: colors.foreground }]}>{product.name}</Text>
            <Text style={[styles.detailBrand, { color: colors.foreground }]}>{product.brand}</Text>
            <Text style={[styles.detailDescription, { color: colors.mutedForeground }]}>{product.description}</Text>
            <View style={[styles.readOnlyNote, { borderColor: colors.border }]}>
              <Feather name="info" size={15} color={colors.mutedForeground} />
              <Text style={[styles.readOnlyText, { color: colors.mutedForeground }]}>Sample catalog · Product details only</Text>
            </View>
            <Pressable
              onPress={() => toggleFavorite(product.id)}
              style={({ pressed }) => [styles.saveButton, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
            >
              <Feather name="heart" size={17} color={colors.background} fill={saved ? colors.background : 'transparent'} />
              <Text style={[styles.saveText, { color: colors.background }]}>{saved ? 'Saved to your edit' : 'Save to your edit'}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { favorites } = useFavorites();
  const [city, setCity] = useState('All cities');
  const [garment, setGarment] = useState('All pieces');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);
  const columns = width >= 1000 ? 4 : width >= 700 ? 3 : 2;
  const webTop = Platform.OS === 'web' ? 67 : 0;
  const webBottom = Platform.OS === 'web' ? 34 : 0;
  const hasFilters = city !== 'All cities' || garment !== 'All pieces' || query.trim().length > 0;
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) =>
      (city === 'All cities' || product.city === city)
      && (garment === 'All pieces' || product.type === garment)
      && (`${product.name} ${product.brand} ${product.city} ${product.type}`.toLowerCase().includes(needle))
    );
  }, [city, garment, query]);
  const reset = () => { setCity('All cities'); setGarment('All pieces'); setQuery(''); };

  const header = (
    <>
      <View style={[styles.nav, { borderBottomColor: colors.border }]}>
        <View style={styles.wordmarkRow}>
          <View style={[styles.brandDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.wordmark, { color: colors.foreground }]}>local thread</Text>
        </View>
        <View style={styles.savedCount}>
          <Feather name="heart" size={17} color={colors.foreground} />
          <Text style={[styles.savedText, { color: colors.foreground }]}>{favorites.length}</Text>
        </View>
      </View>
      <View style={styles.hero}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>A NEIGHBORHOOD EDIT · 04</Text>
        <Text style={[styles.heroTitle, { color: colors.foreground }]}>Wear what’s <Text style={{ color: colors.ocean, fontFamily: 'Fraunces_600SemiBold_Italic' }}>close</Text>{'\n'}to you.</Text>
        <Text style={[styles.heroCopy, { color: colors.mutedForeground }]}>Distinctive garments from small labels in the cities we move through. Made with point of view, chosen for the everyday.</Text>
        <View style={[styles.demoBadge, { backgroundColor: colors.secondary }]}>
          <View style={[styles.demoDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.demoText, { color: colors.foreground }]}>SAMPLE CATALOG — NO COMMERCE</Text>
        </View>
      </View>
      <View style={[styles.filters, { borderTopColor: colors.border, borderBottomColor: colors.border }]}>
        <View style={[styles.search, { backgroundColor: colors.inputBackground }]}>
          <Feather name="search" size={17} color={colors.mutedForeground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Find a piece or label"
            placeholderTextColor={colors.mutedForeground}
            selectionColor={colors.ocean}
            returnKeyType="search"
            style={[styles.searchInput, { color: colors.foreground }]}
            testID="catalog-search"
          />
          {!!query && <Pressable accessibilityLabel="Clear search" hitSlop={8} onPress={() => setQuery('')}><Feather name="x" size={17} color={colors.foreground} /></Pressable>}
        </View>
        <FilterRow values={cities} active={city} onChange={setCity} />
        <FilterRow values={garmentTypes} active={garment} onChange={setGarment} />
        {hasFilters && (
          <Pressable onPress={reset} style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]} testID="reset-filters">
            <Text style={[styles.clearText, { color: colors.primary }]}>Clear edit</Text>
          </Pressable>
        )}
      </View>
      <View style={styles.resultLine}>
        <Text style={[styles.resultText, { color: colors.foreground }]}><Text style={styles.resultMeta}>CATALOG / </Text>{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} found</Text>
        <Text style={[styles.season, { color: colors.mutedForeground }]}>SPRING NOTES 2025</Text>
      </View>
    </>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: Math.max(insets.top, webTop) }]}>
      <FlatList
        key={columns}
        data={filtered}
        numColumns={columns}
        renderItem={({ item }) => <ProductCard item={item} onOpen={setSelected} />}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, webBottom) + 36 }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={filtered.length > 0 || true}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListEmptyComponent={
          <View style={[styles.empty, { backgroundColor: colors.secondary }]}>
            <Feather name="search" size={24} color={colors.primary} />
            <Text style={[styles.emptyKicker, { color: colors.primary }]}>NO NEARBY THREAD</Text>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Nothing in this edit yet.</Text>
            <Text style={[styles.emptyCopy, { color: colors.mutedForeground }]}>Try another city, garment type, or a less specific search.</Text>
            <Pressable onPress={reset} style={({ pressed }) => [styles.resetButton, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}>
              <Text style={[styles.resetText, { color: colors.background }]}>Reset the catalog</Text>
            </Pressable>
          </View>
        }
        ListFooterComponent={
          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>LOCAL THREAD · DEMO DISCOVERY CATALOG</Text>
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>MADE AROUND THE CORNER</Text>
          </View>
        }
      />
      <ProductDetail product={selected} onClose={() => setSelected(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, maxWidth: 1200, width: '100%', alignSelf: 'center' },
  nav: { height: 68, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  wordmarkRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandDot: { width: 10, height: 10, borderRadius: 5 },
  wordmark: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, letterSpacing: -1.4 },
  savedCount: { flexDirection: 'row', alignItems: 'center', gap: 7, minWidth: 36, justifyContent: 'flex-end' },
  savedText: { fontFamily: 'Manrope_700Bold', fontSize: 13 },
  hero: { paddingTop: 42, paddingBottom: 30 },
  eyebrow: { fontFamily: 'DMMono_500Medium', fontSize: 10, letterSpacing: 0.9, marginBottom: 14 },
  heroTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 52, lineHeight: 50, letterSpacing: -2.7 },
  heroCopy: { fontFamily: 'Manrope_400Regular', fontSize: 14, lineHeight: 23, maxWidth: 470, marginTop: 22 },
  demoBadge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 17, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 2 },
  demoDot: { width: 6, height: 6, borderRadius: 3 },
  demoText: { fontFamily: 'Manrope_700Bold', fontSize: 10, letterSpacing: 0.2 },
  filters: { borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 12, gap: 10 },
  search: { height: 46, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 3, paddingHorizontal: 14 },
  searchInput: { flex: 1, height: '100%', fontFamily: 'Manrope_500Medium', fontSize: 13, outlineStyle: 'none' } as never,
  pillRow: { gap: 6, paddingRight: 8 },
  pill: { borderWidth: 1, borderRadius: 100, paddingVertical: 9, paddingHorizontal: 13 },
  pillText: { fontFamily: 'Manrope_500Medium', fontSize: 12 },
  clearButton: { alignSelf: 'flex-end', paddingVertical: 3, paddingHorizontal: 4 },
  clearText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11, textDecorationLine: 'underline' },
  resultLine: { minHeight: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  resultText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13 },
  resultMeta: { fontFamily: 'DMMono_400Regular', fontSize: 9, letterSpacing: 0.7 },
  season: { fontFamily: 'DMMono_400Regular', fontSize: 8, letterSpacing: 0.6 },
  gridRow: { gap: 10 },
  card: { flex: 1, minWidth: 0, marginBottom: 24 },
  photoWrap: { aspectRatio: 0.72, overflow: 'hidden' },
  photo: { width: '100%', height: '100%' },
  photoPressed: { opacity: 0.9, transform: [{ scale: 0.992 }] },
  cityTag: { position: 'absolute', top: 9, left: 9, paddingHorizontal: 7, paddingVertical: 6 },
  meta: { fontFamily: 'DMMono_500Medium', fontSize: 8, letterSpacing: 0.7, textTransform: 'uppercase' },
  heart: { position: 'absolute', top: 8, right: 8, width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  productCopy: { paddingHorizontal: 2, paddingTop: 10 },
  productName: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, lineHeight: 18 },
  productNote: { fontFamily: 'Manrope_400Regular', fontSize: 10, lineHeight: 15, marginTop: 3 },
  garment: { fontFamily: 'DMMono_500Medium', fontSize: 8, letterSpacing: 0.7, textTransform: 'uppercase', marginTop: 6 },
  pressed: { opacity: 0.64 },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  empty: { alignItems: 'center', paddingHorizontal: 24, paddingVertical: 54, marginBottom: 20 },
  emptyKicker: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8, marginTop: 15 },
  emptyTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 29, letterSpacing: -1.1, marginTop: 8 },
  emptyCopy: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20, textAlign: 'center', maxWidth: 300, marginTop: 8 },
  resetButton: { paddingVertical: 12, paddingHorizontal: 16, marginTop: 20 },
  resetText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11 },
  footer: { marginTop: 35, paddingTop: 17, borderTopWidth: StyleSheet.hairlineWidth, flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  footerText: { fontFamily: 'DMMono_400Regular', fontSize: 7, letterSpacing: 0.5 },
  modal: { flex: 1 },
  close: { alignSelf: 'flex-end', width: 48, height: 44, alignItems: 'center', justifyContent: 'center', marginRight: 8, zIndex: 2 },
  modalScroll: { paddingBottom: 24 },
  detailImage: { width: '100%', aspectRatio: 0.92 },
  detailCopy: { paddingHorizontal: 24, paddingTop: 28 },
  detailMeta: { fontFamily: 'DMMono_500Medium', fontSize: 10, letterSpacing: 0.8, textTransform: 'uppercase' },
  detailTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 38, lineHeight: 40, letterSpacing: -1.5, marginTop: 13 },
  detailBrand: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, marginTop: 10 },
  detailDescription: { fontFamily: 'Manrope_400Regular', fontSize: 14, lineHeight: 23, marginTop: 14 },
  readOnlyNote: { flexDirection: 'row', gap: 9, alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 16, marginTop: 22 },
  readOnlyText: { fontFamily: 'Manrope_500Medium', fontSize: 11 },
  saveButton: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 24 },
  saveText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
});