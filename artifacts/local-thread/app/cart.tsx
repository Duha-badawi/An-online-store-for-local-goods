import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '@/context/CartContext';
import { productImages, products } from '@/data/catalog';
import { useColors } from '@/hooks/useColors';

const money = (value: number) => `$${value.toFixed(2)}`;

export default function CartScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const {
    items,
    itemCount,
    subtotal,
    isHydrated,
    persistenceError,
    increment,
    decrement,
    removeItem,
  } = useCart();
  const webTop = Platform.OS === 'web' ? 67 : 0;
  const webBottom = Platform.OS === 'web' ? 34 : 0;
  const cartProducts = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? [{ item, product }] : [];
  });

  const requestCheckout = () => {
    Alert.alert(
      'Sign-in required',
      'Secure sign-in must be configured before checkout can begin. No password or payment details are being collected yet. Your cart will stay saved.',
      [{ text: 'Keep browsing', style: 'cancel' }, { text: 'OK' }],
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: Math.max(insets.top, webTop) }]}>
      <View style={[styles.nav, { borderBottomColor: colors.border }]}>
        <Pressable
          accessibilityLabel="Back"
          accessibilityRole="button"
          hitSlop={10}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.navTitle, { color: colors.foreground }]}>Your cart</Text>
        <View style={styles.count}>
          <Feather name="shopping-bag" size={17} color={colors.foreground} />
          <Text style={[styles.countText, { color: colors.foreground }]}>{itemCount}</Text>
        </View>
      </View>

      {persistenceError ? (
        <View accessibilityRole="alert" style={[styles.storageError, { backgroundColor: colors.secondary }]}>
          <Feather name="alert-circle" size={15} color={colors.primary} />
          <Text style={[styles.storageErrorText, { color: colors.foreground }]}>{persistenceError}</Text>
        </View>
      ) : null}

      {!isHydrated ? (
        <View style={styles.center}>
          <Text style={[styles.loading, { color: colors.mutedForeground }]}>LOADING SAVED CART</Text>
        </View>
      ) : cartProducts.length === 0 ? (
        <View style={styles.center}>
          <Feather name="shopping-bag" size={28} color={colors.primary} />
          <Text style={[styles.emptyKicker, { color: colors.primary }]}>YOUR BAG IS OPEN</Text>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Find something nearby.</Text>
          <Text style={[styles.emptyCopy, { color: colors.mutedForeground }]}>Add an outfit from its detail page and it will stay here on this device.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/')}
            style={({ pressed }) => [styles.browseButton, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
            testID="cart-browse-outfits"
          >
            <Text style={[styles.browseText, { color: colors.background }]}>Browse outfits</Text>
            <Feather name="arrow-right" size={17} color={colors.background} />
          </Pressable>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, webBottom) + 32 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heading}>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>LOCAL SELECTION</Text>
            <Text style={[styles.title, { color: colors.foreground }]}>{itemCount} {itemCount === 1 ? 'piece' : 'pieces'} in your bag.</Text>
          </View>

          {cartProducts.map(({ item, product }) => (
            <View key={product.id} style={[styles.line, { borderTopColor: colors.border }]}>
              <Pressable
                accessibilityLabel={`View ${product.name}`}
                onPress={() => router.push({ pathname: '/product/[id]', params: { id: String(product.id) } })}
              >
                <Image source={productImages[product.images[0].source]} style={[styles.image, { backgroundColor: colors.secondary }]} contentFit="cover" />
              </Pressable>
              <View style={styles.lineCopy}>
                <Text style={[styles.city, { color: colors.primary }]}>{product.city} · {product.type}</Text>
                <Text numberOfLines={2} style={[styles.productName, { color: colors.foreground }]}>{product.name}</Text>
                <Text style={[styles.price, { color: colors.mutedForeground }]}>{money(product.price)} each</Text>
                <View style={styles.actions}>
                  <View style={[styles.stepper, { borderColor: colors.border }]}>
                    <Pressable
                      accessibilityLabel={`Decrease ${product.name} quantity`}
                      onPress={() => decrement(product.id)}
                      style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}
                      testID={`cart-decrement-${product.id}`}
                    >
                      <Feather name="minus" size={16} color={colors.foreground} />
                    </Pressable>
                    <Text accessibilityLabel={`Quantity ${item.quantity}`} style={[styles.quantity, { color: colors.foreground }]}>{item.quantity}</Text>
                    <Pressable
                      accessibilityLabel={`Increase ${product.name} quantity`}
                      onPress={() => increment(product.id)}
                      style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}
                      testID={`cart-increment-${product.id}`}
                    >
                      <Feather name="plus" size={16} color={colors.foreground} />
                    </Pressable>
                  </View>
                  <Pressable
                    accessibilityLabel={`Remove ${product.name} from cart`}
                    onPress={() => removeItem(product.id)}
                    style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
                    testID={`cart-remove-${product.id}`}
                  >
                    <Text style={[styles.removeText, { color: colors.primary }]}>Remove</Text>
                  </Pressable>
                </View>
              </View>
              <Text style={[styles.lineTotal, { color: colors.foreground }]}>{money(product.price * item.quantity)}</Text>
            </View>
          ))}

          <View style={[styles.summary, { borderTopColor: colors.foreground }]}>
            <Text style={[styles.summaryLabel, { color: colors.foreground }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: colors.foreground }]}>{money(subtotal)}</Text>
          </View>
          <Text style={[styles.disclosure, { color: colors.mutedForeground }]}>Shipping and taxes would be calculated after secure sign-in is configured.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={requestCheckout}
            style={({ pressed }) => [styles.checkout, { backgroundColor: colors.foreground }, pressed && styles.buttonPressed]}
            testID="checkout"
          >
            <Feather name="lock" size={16} color={colors.background} />
            <Text style={[styles.checkoutText, { color: colors.background }]}>Continue to secure sign-in</Text>
          </Pressable>
          <Text style={[styles.authNote, { color: colors.mutedForeground }]}>Sign-in setup is pending. This app does not collect credentials or process orders or payments yet.</Text>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  nav: { height: 68, borderBottomWidth: StyleSheet.hairlineWidth, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconButton: { width: 42, height: 44, justifyContent: 'center' },
  navTitle: { position: 'absolute', left: 62, right: 62, textAlign: 'center', fontFamily: 'Manrope_800ExtraBold', fontSize: 17 },
  count: { minWidth: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  countText: { fontFamily: 'Manrope_700Bold', fontSize: 13 },
  content: { paddingHorizontal: 20, width: '100%', maxWidth: 820, alignSelf: 'center' },
  heading: { paddingVertical: 34 },
  eyebrow: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8 },
  title: { fontFamily: 'Fraunces_600SemiBold', fontSize: 37, lineHeight: 41, letterSpacing: -1.5, marginTop: 9 },
  storageError: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 20 },
  storageErrorText: { flex: 1, fontFamily: 'Manrope_500Medium', fontSize: 11, lineHeight: 16 },
  line: { borderTopWidth: StyleSheet.hairlineWidth, paddingVertical: 18, flexDirection: 'row', gap: 14 },
  image: { width: 88, height: 116 },
  lineCopy: { flex: 1, minWidth: 0 },
  city: { fontFamily: 'DMMono_500Medium', fontSize: 8, letterSpacing: 0.6, textTransform: 'uppercase' },
  productName: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, lineHeight: 19, marginTop: 5 },
  price: { fontFamily: 'Manrope_400Regular', fontSize: 11, marginTop: 3 },
  actions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 12 },
  stepper: { height: 36, flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  stepButton: { width: 36, height: 34, alignItems: 'center', justifyContent: 'center' },
  quantity: { width: 24, textAlign: 'center', fontFamily: 'Manrope_700Bold', fontSize: 12 },
  remove: { minHeight: 36, justifyContent: 'center' },
  removeText: { fontFamily: 'Manrope_700Bold', fontSize: 10, textDecorationLine: 'underline' },
  lineTotal: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  summary: { borderTopWidth: 2, paddingTop: 18, marginTop: 14, flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15 },
  summaryValue: { fontFamily: 'Fraunces_600SemiBold', fontSize: 24 },
  disclosure: { fontFamily: 'Manrope_400Regular', fontSize: 11, lineHeight: 17, marginTop: 8 },
  checkout: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 20, paddingHorizontal: 16 },
  checkoutText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
  authNote: { fontFamily: 'Manrope_400Regular', fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 40 },
  loading: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8 },
  emptyKicker: { fontFamily: 'DMMono_500Medium', fontSize: 9, letterSpacing: 0.8, marginTop: 16 },
  emptyTitle: { fontFamily: 'Fraunces_600SemiBold', fontSize: 30, letterSpacing: -1, marginTop: 8, textAlign: 'center' },
  emptyCopy: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 20, textAlign: 'center', maxWidth: 340, marginTop: 8 },
  browseButton: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 18, marginTop: 22 },
  browseText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11 },
  pressed: { opacity: 0.62 },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
});