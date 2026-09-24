import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavorites } from '@/context/FavoritesContext';
import { useCart } from '@/context/CartContext';
import { Product, productImages, products } from '@/data/catalog';
import { useColors } from '@/hooks/useColors';

function FavoriteCard({ item }: { item: Product }) {
  const colors = useColors();
  const { toggleFavorite } = useFavorites();

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityLabel={`View details for ${item.name}`}
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/product/[id]', params: { id: String(item.id) } })}
        style={({ pressed }) => [styles.photoWrap, { backgroundColor: colors.secondary }, pressed && styles.photoPressed]}
      >
        <Image source={productImages[item.images[0].source]} style={styles.photo} contentFit="cover" transition={220} />
        <View style={[styles.cityTag, { backgroundColor: colors.paperOverlay }]}>
          <Text style={[styles.cityText, { color: colors.foreground }]}>{item.city}</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityLabel={`Remove ${item.name} from favorites`}
        accessibilityRole="button"
        onPress={() => toggleFavorite(item.id)}
        style={({ pressed }) => [styles.removeButton, { backgroundColor: colors.paperOverlay }, pressed && styles.pressed]}
        testID={`remove-favorite-${item.id}`}
      >
        <Feather name="x" size={18} color={colors.foreground} />
      </Pressable>
      <Pressable
        accessibilityLabel={`View details for ${item.name}`}
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/product/[id]', params: { id: String(item.id) } })}
        style={({ pressed }) => [styles.copy, pressed && styles.pressed]}
      >
        <Text numberOfLines={2} style={[styles.name, { color: colors.foreground }]}>{item.name}</Text>
        <Text numberOfLines={2} style={[styles.note, { color: colors.mutedForeground }]}>{item.brand} · {item.note}</Text>
        <Text style={[styles.type, { color: colors.primary }]}>{item.type}</Text>
      </Pressable>
    </View>
  );
}

export default function FavoritesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { favorites, persistenceError } = useFavorites();
  const { itemCount } = useCart();
  const savedProducts = useMemo(() => products.filter((product) => favorites.includes(product.id)), [favorites]);
  const columns = width >= 1000 ? 4 : width >= 700 ? 3 : 2;
  const webTop = Platform.OS === 'web' ? 67 : 0;
  const webBottom = Platform.OS === 'web' ? 34 : 0;

  const header = (
    <>
      <View style={[styles.nav, { borderBottomColor: colors.border }]}>
        <Pressable
          accessibilityLabel="Back to catalog"
          accessibilityRole="button"
          hitSlop={10}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.wordmarkRow}>
          <View style={[styles.brandDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.wordmark, { color: colors.foreground }]}>local thread</Text>
        </View>
        <Pressable
          accessibilityLabel={`Open cart, ${itemCount} items`}
          accessibilityRole="button"
          onPress={() => router.push('/cart')}
          style={({ pressed }) => [styles.countBadge, pressed && styles.pressed]}
          testID="favorites-open-cart"
        >
          <Feather name="shopping-bag" size={16} color={colors.foreground} />
          <Text style={[styles.countBadgeText, { color: colors.foreground }]}>{itemCount}</Text>
        </Pressable>
      </View>
      {persistenceError ? (
        <View accessibilityRole="alert" style={[styles.storageError, { backgroundColor: colors.secondary }]}>
          <Feather name="alert-circle" size={15} color={colors.primary} />
          <Text style={[styles.storageErrorText, { color: colors.foreground }]}>{persistenceError}</Text>
        </View>
      ) : null}
      <View style={styles.heading}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>YOUR EDIT</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>Saved <Text style={{ color: colors.ocean, fontFamily: 'Fraunces_600SemiBold_Italic' }}>nearby.</Text></Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {savedProducts.length} {savedProducts.length === 1 ? 'outfit' : 'outfits'} saved from the sample catalog.
        </Text>
      </View>
    </>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: Math.max(insets.top, webTop) }]}>
      <FlatList
        key={columns}
        data={savedProducts}
        numColumns={columns}
        renderItem={({ item }) => <FavoriteCard item={item} />}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, webBottom) + 36 }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={savedProducts.length > 0}
        ListEmptyComponent={
          <View style={[styles.empty, { backgroundColor: colors.secondary }]}>
            <Feather name="heart" size={25} color={colors.primary} />
            <Text style={[styles.emptyKicker, { color: colors.primary }]}>NOTHING SAVED YET</Text>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Build your local edit.</Text>
            <Text style={[styles.emptyCopy, { color: colors.mutedForeground }]}>Tap the heart on any outfit to keep it close.</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
              style={({ pressed }) => [styles.browseButton, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
              testID="browse-outfits"
            >
              <Text style={[styles.browseText, { color: colors.background }]}>Browse outfits</Text>
              <Feather name="arrow-right" size={17} color={colors.background} />
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, maxWidth: 1200, width: '100%', alignSelf: 'center', flexGrow: 1 },
  nav: { height: 68, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconButton: { width: 42, height: 44, justifyContent: 'center' },
  wordmarkRow: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, pointerEvents: 'none' },
  brandDot: { width: 9, height: 9, borderRadius: 5 },
  wordmark: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, letterSpacing: -1.1 },
  countBadge: { minWidth: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  countBadgeText: { fontFamily: 'Manrope_700Bold', fontSize: 13 },
  storageError: { minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 12 },
  storageErrorText: { flex: 1, fontFamily: 'Manrope_500Medium', fontSize: 11, lineHeight: 16 },
  heading: { paddingTop: 36, paddingBottom: 28 },
  eyebrow: { fontFamily: 'DMMono_500Medium', fontSize: 10, letterSpacing: 0.9 },
  title: { fontFamily: 'Fraunces_600SemiBold', fontSize: 42, lineHeight: 47, letterSpacing: -2, marginTop: 10 },
  subtitle: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20, marginTop: 10 },
  gridRow: { gap: 10 },
  card: { flex: 1, minWidth: 0, marginBottom: 24 },
  photoWrap: { aspectRatio: 0.72, overflow: 'hidden' },
  photo: { width: '100%', height: '100%' },
  photoPressed: { opacity: 0.9, transform: [{ scale: 0.992 }] },
  cityTag: { position: 'absolute', top: 9, left: 9, paddingHorizontal: 7, paddingVertical: 6 },
  cityText: { fontFamily: 'DMMono_500Medium', fontSize: 8, letterSpacing: 0.7, textTransform: 'uppercase' },
  removeButton: { position: 'absolute', top: 8, right: 8, width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  copy: { paddingHorizontal: 2, paddingTop: 10 },
  name: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, lineHeight: 18 },
  note: { fontFamily: 'Manrope_400Regular', fontSize: 10, lineHeight: 15, marginTop: 3 },
  type: { fontFamily: 'DMMono_500Medium', fontSize: 8, letterSpacing: 0.7, textTransform: 'uppercase', marginTop: 6 },
  empty: { flex: 1, minHeight: 340, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 48 },
  emptyKicker: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8, marginTop: 15 },
  emptyTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 29, letterSpacing: -1.1, marginTop: 8 },
  emptyCopy: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 8 },
  browseButton: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 18, marginTop: 21 },
  browseText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11 },
  pressed: { opacity: 0.62 },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
});