import { StatusBar } from 'expo-status-bar';
import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRef, useState } from 'react';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const slides = [
  {
    id: 'welcome',
    title: 'Welcome To CaribPay',
    description: 'Your all-in-one solution for Caribbean payments.',
    image: require('./assets/image_1.png'),
  },
  {
    id: 'send',
    title: 'Send. Money. Receive. Money. One Tap.',
    description: 'Experience the future of Caribbean payments.Send and receive money to friends,family and businesses with one tap.',
    image: require('./assets/image_2.png'),
  },
  {
    id: 'scan',
    title: 'Ditch Your Wallet.',
    description: 'Pay at your favorite places directly from the caribpay app. It\'s money simplified.',
    image: require('./assets/image_3.png'),
  },
  {
    id: 'track',
    title: 'Your Security Is Our Priority.',
    description: 'We ensure your transactions and data are protected with the highest level of security.',
    image: require('./assets/image_4.png'),
  },
];

export default function OnboardingScreen({ onDone }) {
  const [currentStep, setCurrentStep] = useState(0);
  const flatListRef = useRef(null);

  const isLastSlide = currentStep === slides.length - 1;

  const scrollToStep = (index) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setCurrentStep(index);
  };

  const handleNext = () => {
    if (isLastSlide) {
      onDone?.();
    } else {
      scrollToStep(currentStep + 1);
    }
  };

  const handleSkip = () => scrollToStep(slides.length - 1);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentStep(viewableItems[0].index);
    }
  }).current;

  const renderSlide = ({ item }) => {
    const isSecondSlide = item.id === 'send';
    return (
      <View style={styles.slide}>
        <View style={styles.illustrationWrap}>
          {item.image ? (
            <Image source={item.image} style={styles.illustrationImage} resizeMode="contain" />
          ) : (
            <Text style={styles.illustration}>{item.illustration}</Text>
          )}
        </View>
        <View style={[styles.textBlock, isSecondSlide ? styles.raisedTextBlock : null]}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        style={styles.flatList}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((item, index) => (
            <View
              key={item.id}
              style={[styles.dot, index === currentStep ? styles.dotActive : styles.dotInactive]}
            />
          ))}
        </View>

        <View style={styles.actionsRow}>
          {!isLastSlide ? (
            <Pressable onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          ) : (
            <View />
          )}

          <Pressable style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>{isLastSlide ? 'Get Started' : 'Next'}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingBottom: 44,
  },
  flatList: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingTop: 56,
    paddingBottom: 16,
  },
  textBlock: {
    width: '100%',
    alignItems: 'center',
  },
  illustrationWrap: {
    width: 248,
    height: 248,
    borderRadius: 124,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  illustration: {
    fontSize: 148,
  },
  illustrationImage: {
    width: 250,
    height: 250,
  },
  raisedTextBlock: {
    marginTop: -24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111111',
    textAlign: 'center',
    marginBottom: 14,
    maxWidth: 300,
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#1f1f1f',
    textAlign: 'center',
    maxWidth: 290,
    alignSelf: 'center',
  },
  footer: {
    width: '100%',
    paddingHorizontal: 28,
    paddingBottom: 24,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 46,
    gap: 10,
    alignSelf: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotActive: {
    backgroundColor: '#0000F5',
  },
  dotInactive: {
    backgroundColor: '#a7a7a7',
  },
  actionsRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skipText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0000F5',
  },
  button: {
    minWidth: 92,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    backgroundColor: '#0000F5',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
  },
});
