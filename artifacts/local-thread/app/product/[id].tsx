import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavorites } from '@/context/FavoritesContext';
import { useCart } from '@/context/CartContext';
import { ProductImage, productImages, products } from '@/data/catalog';
import { useColors } from '@/hooks/useColors';

function goBackToCatalog() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

function GalleryImage({ image, label }: { image: ProductImage; label: string }) {
  const colors = useColors();
  const cropStyle = image.kind === 'detail-crop'
    ? {
        transform: [{ scale: 1.7 }],
        transformOrigin: image.focus === 'top' ? 'center top' : image.focus === 'bottom' ? 'center bottom' : 'center',
      }
    : undefined;

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="image"
      style={[styles.galleryFrame, { backgroundColor: colors.secondary }]}
    >
      <Image
        source={productImages[image.source]}
        style={[styles.galleryImage, cropStyle]}
        contentFit="cover"
        transition={180}
      />
      <View style={[styles.imageLabel, { backgroundColor: colors.paperOverlay }]}>
        <Text style={[styles.imageLabelText, { color: colors.foreground }]}>{image.label}</Text>
      </View>
    </View>
  );
}

export default function ProductDetailsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const rawId = Array.isArray(id) ? id[0] : id;
  const product = products.find((item) => String(item.id) === rawId);
  const [activeImage, setActiveImage] = useState(0);
  const { isFavorite, toggleFavorite, persistenceError } = useFavorites();
  const { addItem, itemCount, persistenceError: cartPersistenceError } = useCart();
  const webTop = Platform.OS === 'web' ? 67 : 0;
  const webBottom = Platform.OS === 'web' ? 34 : 0;
  const topInset = Math.max(insets.top, webTop);
  const bottomInset = Math.max(insets.bottom, webBottom);
  const isWide = width >= 760;

  if (!product) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background, paddingTop: topInset, paddingBottom: bottomInset }]}>
        <Feather name="map-pin" size={28} color={colors.primary} />
        <Text style={[styles.notFoundKicker, { color: colors.primary }]}>PIECE NOT FOUND</Text>
        <Text style={[styles.notFoundTitle, { color: colors.foreground }]}>This thread has moved on.</Text>
        <Text style={[styles.notFoundCopy, { color: colors.mutedForeground }]}>
          The item link may be incomplete or no longer part of this sample catalog.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={goBackToCatalog}
          style={({ pressed }) => [styles.catalogButton, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
        >
          <Feather name="arrow-left" size={17} color={colors.background} />
          <Text style={[styles.catalogButtonText, { color: colors.background }]}>Back to catalog</Text>
        </Pressable>
      </View>
    );
  }

  const saved = isFavorite(product.id);
  const selectedImage = product.images[activeImage] ?? product.images[0];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.topBar,
          {
            borderBottomColor: colors.border,
            paddingTop: topInset,
            height: topInset + 58,
            backgroundColor: colors.background,
          },
        ]}
      >
        <Pressable
          accessibilityLabel="Back to catalog"
          accessibilityRole="button"
          hitSlop={10}
          onPress={goBackToCatalog}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.topTitle}>
          <Text numberOfLines={1} style={[styles.topTitleText, { color: colors.foreground }]}>{product.name}</Text>
          <Text style={[styles.topMeta, { color: colors.mutedForeground }]}>SAMPLE CATALOG</Text>
        </View>
        <View style={styles.topActions}>
          <Pressable
            accessibilityLabel={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            accessibilityRole="button"
            accessibilityState={{ selected: saved }}
            hitSlop={6}
            onPress={() => toggleFavorite(product.id)}
            style={({ pressed }) => [styles.compactIconButton, pressed && styles.pressed]}
            testID="detail-favorite"
          >
            <Feather name="heart" size={20} color={saved ? colors.primary : colors.foreground} fill={saved ? colors.primary : 'transparent'} />
          </Pressable>
          <Pressable
            accessibilityLabel={`Open cart, ${itemCount} items`}
            accessibilityRole="button"
            hitSlop={6}
            onPress={() => router.push('/cart')}
            style={({ pressed }) => [styles.cartLink, pressed && styles.pressed]}
            testID="detail-open-cart"
          >
            <Feather name="shopping-bag" size={20} color={colors.foreground} />
            <Text style={[styles.cartCount, { color: colors.foreground }]}>{itemCount}</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: topInset + 58, paddingBottom: bottomInset + 36 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.detailLayout, isWide && styles.detailLayoutWide]}>
          <View
            style={[
              styles.galleryColumn,
              isWide && styles.galleryColumnWide,
              isWide && Platform.OS === 'web' && styles.galleryColumnWebSticky,
            ]}
          >
            <GalleryImage image={selectedImage} label={`${product.name}: ${selectedImage.label}`} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbnailRow}
              accessibilityLabel="Product photo gallery"
            >
              {product.images.map((image, index) => {
                const selected = activeImage === index;
                return (
                  <Pressable
                    key={`${image.source}-${image.label}`}
                    accessibilityLabel={`Show ${image.label}`}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setActiveImage(index)}
                    style={({ pressed }) => [
                      styles.thumbnail,
                      { borderColor: selected ? colors.primary : colors.border },
                      pressed && styles.pressed,
                    ]}
                  >
                    <Image source={productImages[image.source]} style={styles.thumbnailImage} contentFit="cover" />
                    <View style={[styles.thumbnailNumber, { backgroundColor: colors.paperOverlay }]}>
                      <Text style={[styles.thumbnailNumberText, { color: colors.foreground }]}>{String(index + 1).padStart(2, '0')}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Text style={[styles.galleryDisclosure, { color: colors.mutedForeground }]}>
              Detail images are labeled crops of the same catalog photo, not additional garment views.
            </Text>
          </View>

          <View style={[styles.copyColumn, isWide && styles.copyColumnWide]}>
            <Text style={[styles.detailMeta, { color: colors.primary }]}>{product.city} · {product.type}</Text>
            <Text style={[styles.detailTitle, { color: colors.foreground }]}>{product.name}</Text>
            <Text style={[styles.detailBrand, { color: colors.foreground }]}>{product.brand}</Text>
            <Text style={[styles.detailNote, { color: colors.ocean }]}>{product.note}</Text>
            <Text style={[styles.detailDescription, { color: colors.mutedForeground }]}>{product.description}</Text>
            <Text style={[styles.detailPrice, { color: colors.foreground }]}>${product.price.toFixed(2)}</Text>

            {persistenceError || cartPersistenceError ? (
              <View accessibilityRole="alert" style={[styles.storageError, { backgroundColor: colors.secondary }]}>
                <Feather name="alert-circle" size={15} color={colors.primary} />
                <Text style={[styles.storageErrorText, { color: colors.foreground }]}>{persistenceError ?? cartPersistenceError}</Text>
              </View>
            ) : null}

            <View style={[styles.demoNotice, { backgroundColor: colors.secondary }]}>
              <Feather name="info" size={16} color={colors.primary} />
              <Text style={[styles.demoNoticeText, { color: colors.foreground }]}>
                Demo item information · discovery only, no commerce
              </Text>
            </View>

            <View style={[styles.section, { borderTopColor: colors.border }]}>
              <Text style={[styles.sectionKicker, { color: colors.primary }]}>FROM THE SELLER</Text>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Seller notes</Text>
              {product.sellerNotes.map((note) => (
                <View key={note} style={styles.noteRow}>
                  <View style={[styles.noteDot, { backgroundColor: colors.ocean }]} />
                  <Text style={[styles.noteText, { color: colors.mutedForeground }]}>{note}</Text>
                </View>
              ))}
            </View>

            <Pressable
              accessibilityLabel={`Add ${product.name} to cart`}
              accessibilityRole="button"
              onPress={() => addItem(product.id)}
              style={({ pressed }) => [styles.addButton, { backgroundColor: colors.primary }, pressed && styles.buttonPressed]}
              testID="add-to-cart"
            >
              <Feather name="shopping-bag" size={18} color={colors.primaryForeground} />
              <Text style={[styles.saveText, { color: colors.primaryForeground }]}>Add to cart · ${product.price.toFixed(2)}</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: saved }}
              onPress={() => toggleFavorite(product.id)}
              style={({ pressed }) => [styles.saveButton, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
            >
              <Feather name="heart" size={18} color={colors.background} fill={saved ? colors.background : 'transparent'} />
              <Text style={[styles.saveText, { color: colors.background }]}>
                {saved ? 'Saved to your edit' : 'Save to your edit'}
              </Text>
            </Pressable>

            <View style={[styles.section, { borderTopColor: colors.border }]}>
              <Text style={[styles.sectionKicker, { color: colors.primary }]}>CONVERSATION</Text>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Buyer comments</Text>
              {product.comments.length > 0 ? product.comments.map((comment) => (
                <View key={comment.id} style={[styles.comment, { backgroundColor: colors.inputBackground }]}>
                  <View style={styles.commentHeading}>
                    <Text style={[styles.commentAuthor, { color: colors.foreground }]}>{comment.author}</Text>
                    <Text style={[styles.sampleLabel, { color: colors.primary }]}>SAMPLE · NOT AN ACTUAL BUYER</Text>
                  </View>
                  <Text style={[styles.commentText, { color: colors.mutedForeground }]}>{comment.text}</Text>
                </View>
              )) : (
                <View style={[styles.noComments, { borderColor: colors.border }]}>
                  <Feather name="message-circle" size={20} color={colors.mutedForeground} />
                  <View style={styles.noCommentsCopy}>
                    <Text style={[styles.noCommentsTitle, { color: colors.foreground }]}>No buyer comments yet</Text>
                    <Text style={[styles.noCommentsText, { color: colors.mutedForeground }]}>
                      This demo item has no buyer feedback. No claims have been inferred or verified.
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 5,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 7,
  },
  iconButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  topActions: { flexDirection: 'row', alignItems: 'center' },
  compactIconButton: { width: 38, height: 44, alignItems: 'center', justifyContent: 'center' },
  cartLink: { minWidth: 42, height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 },
  cartCount: { fontFamily: 'Manrope_700Bold', fontSize: 10 },
  topTitle: { flex: 1, minWidth: 0, alignItems: 'center', paddingBottom: 5 },
  topTitleText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13 },
  topMeta: { fontFamily: 'DMMono_500Medium', fontSize: 7, letterSpacing: 0.7, marginTop: 3 },
  scrollContent: { width: '100%' },
  detailLayout: { width: '100%', maxWidth: 1200, alignSelf: 'center' },
  detailLayoutWide: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 28, gap: 44, paddingTop: 30 },
  galleryColumn: { width: '100%' },
  galleryColumnWide: { flex: 1.12, minWidth: 0 },
  galleryColumnWebSticky: { position: 'sticky', top: 88 } as never,
  galleryFrame: { width: '100%', aspectRatio: 0.82, overflow: 'hidden' },
  galleryImage: { width: '100%', height: '100%' },
  imageLabel: { position: 'absolute', left: 12, bottom: 12, paddingHorizontal: 9, paddingVertical: 7 },
  imageLabelText: { fontFamily: 'DMMono_500Medium', fontSize: 8, letterSpacing: 0.5, textTransform: 'uppercase' },
  thumbnailRow: { gap: 9, paddingHorizontal: 20, paddingTop: 12 },
  thumbnail: { width: 78, height: 94, borderWidth: 2, overflow: 'hidden' },
  thumbnailImage: { width: '100%', height: '100%' },
  thumbnailNumber: { position: 'absolute', bottom: 4, right: 4, paddingHorizontal: 4, paddingVertical: 3 },
  thumbnailNumberText: { fontFamily: 'DMMono_500Medium', fontSize: 7 },
  galleryDisclosure: { fontFamily: 'Manrope_400Regular', fontSize: 10, lineHeight: 15, paddingHorizontal: 20, marginTop: 10 },
  copyColumn: { paddingHorizontal: 24, paddingTop: 30 },
  copyColumnWide: { flex: 0.88, minWidth: 0, paddingHorizontal: 0, paddingTop: 12, paddingBottom: 40 },
  detailMeta: { fontFamily: 'DMMono_500Medium', fontSize: 10, letterSpacing: 0.8, textTransform: 'uppercase' },
  detailTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 40, lineHeight: 42, letterSpacing: -1.6, marginTop: 13 },
  detailBrand: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, marginTop: 11 },
  detailNote: { fontFamily: 'Fraunces_600SemiBold_Italic', fontSize: 19, lineHeight: 25, marginTop: 18 },
  detailDescription: { fontFamily: 'Manrope_400Regular', fontSize: 14, lineHeight: 23, marginTop: 13 },
  detailPrice: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, marginTop: 17 },
  storageError: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 12, marginTop: 18 },
  storageErrorText: { flex: 1, fontFamily: 'Manrope_500Medium', fontSize: 11, lineHeight: 16 },
  demoNotice: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, marginTop: 22 },
  demoNoticeText: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 10, lineHeight: 15 },
  section: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 22, marginTop: 28 },
  sectionKicker: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8 },
  sectionTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 25, letterSpacing: -0.7, marginTop: 7, marginBottom: 14 },
  noteRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 9 },
  noteDot: { width: 5, height: 5, borderRadius: 3, marginTop: 7 },
  noteText: { flex: 1, fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20 },
  saveButton: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 26 },
  addButton: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 26 },
  saveText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  comment: { padding: 15 },
  commentHeading: { gap: 4, marginBottom: 8 },
  commentAuthor: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  sampleLabel: { fontFamily: 'DMMono_500Medium', fontSize: 7, letterSpacing: 0.5 },
  commentText: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20 },
  noComments: { borderWidth: 1, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  noCommentsCopy: { flex: 1 },
  noCommentsTitle: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13 },
  noCommentsText: { fontFamily: 'Manrope_400Regular', fontSize: 12, lineHeight: 18, marginTop: 4 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  notFoundKicker: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8, marginTop: 16 },
  notFoundTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 31, letterSpacing: -1, textAlign: 'center', marginTop: 9 },
  notFoundCopy: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20, textAlign: 'center', maxWidth: 330, marginTop: 10 },
  catalogButton: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, paddingHorizontal: 20, marginTop: 24 },
  catalogButtonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  pressed: { opacity: 0.62 },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
});