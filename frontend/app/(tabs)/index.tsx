import { useRef, useState } from "react";
import {
  Animated,
  Image,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme
} from "react-native";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const wallpapers = [
    {
      image: require("@/assets/images/dffs.png"),
      color: "#FF3B30",
    },
    {
      image: require("@/assets/images/gdws.png"),
      color: "#007AFF",
    },
    {
      image: require("@/assets/images/daws.png"),
      color: "#34C759",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [backgroundImage, setBackgroundImage] = useState(null);

  const currentColor = wallpapers[currentIndex].color;

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % wallpapers.length);
  };

  const goPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? wallpapers.length - 1 : prev - 1
    );
  };

  const handleSetWallpaper = () => {
    setBackgroundImage(wallpapers[currentIndex].image);
  };

/* ---------------- DRAG CARTA GRANDE ---------------- */

const panBig = useRef(new Animated.ValueXY()).current;

const startBig = useRef({ x: 0, y: 0 });
const touchBig = useRef({ x: 0, y: 0 });

const panResponderBig = useRef(
  PanResponder.create({
    onStartShouldSetPanResponder: () => false,

    onMoveShouldSetPanResponder: (evt, gestureState) => {
      return (
        Math.abs(gestureState.dx) > 5 ||
        Math.abs(gestureState.dy) > 5
      );
    },

    onPanResponderGrant: (evt, gestureState) => {
      touchBig.current = {
        x: gestureState.moveX,
        y: gestureState.moveY,
      };

      startBig.current = {
        x: panBig.x.__getValue(),
        y: panBig.y.__getValue(),
      };
    },

    onPanResponderMove: (evt, gestureState) => {
      const newX =
        startBig.current.x +
        (gestureState.moveX - touchBig.current.x);

      const newY =
        startBig.current.y +
        (gestureState.moveY - touchBig.current.y);

      panBig.setValue({ x: newX, y: newY });
    },

    onPanResponderRelease: () => {},
  })
).current;  

  /* ---------------- DRAG REAL ---------------- */

const pan = useRef(new Animated.ValueXY()).current;

const startPosition = useRef({ x: 0, y: 0 });
const initialTouch = useRef({ x: 0, y: 0 });

const panResponder = useRef(
  PanResponder.create({
    onStartShouldSetPanResponder: () => false,

    onMoveShouldSetPanResponder: (evt, gestureState) => {
      return (
        Math.abs(gestureState.dx) > 5 ||
        Math.abs(gestureState.dy) > 5
      );
    },

    onPanResponderGrant: (evt, gestureState) => {
      initialTouch.current = {
        x: gestureState.moveX,
        y: gestureState.moveY,
      };

      startPosition.current = {
        x: pan.x.__getValue(),
        y: pan.y.__getValue(),
      };
    },

    onPanResponderMove: (evt, gestureState) => {
      const newX =
        startPosition.current.x +
        (gestureState.moveX - initialTouch.current.x);

      const newY =
        startPosition.current.y +
        (gestureState.moveY - initialTouch.current.y);

      pan.setValue({ x: newX, y: newY });
    },

    onPanResponderRelease: () => {},
  })
).current;

  /* ------------------------------------------------ */

  return (
    <View style={styles.screen}>
      {/* Fondo dinámico */}
      {backgroundImage ? (
        <Image source={backgroundImage} style={styles.backgroundImage} />
      ) : (
        <View
          style={[
            styles.defaultBackground,
            { backgroundColor: isDark ? "#121212" : "#EAEAEA" },
          ]}
        />
      )}
      
      {/* NUEVA CARTA TRANSPARENTE */}
      <Animated.View
        {...panResponderBig.panHandlers}
        style={[
          styles.transparentCard,
          {
            transform: [
              { translateX: panBig.x },
              { translateY: panBig.y },
            ],
            backgroundColor: isDark
              ? "rgba(30,30,30,0.6)"
              : "rgba(255,255,255,0.15)",
            borderColor: isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(255,255,255,0.3)",
          },
        ]}
      >
        <View 
        style={styles.macHeader}>
          <View style={[styles.macDot, { backgroundColor: "#FF5F57" }]} />
          <View style={[styles.macDot, { backgroundColor: "#FEBC2E" }]} />
          <View style={[styles.macDot, { backgroundColor: "#28C840" }]} />
        </View>
        
        <View style={styles.topBarContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.topBarContent}
          >
            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Black background</Text>
            </Pressable>

            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Blue</Text>
            </Pressable>

            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Green</Text>
            </Pressable>

            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Red</Text>
            </Pressable>

            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Purple</Text>
            </Pressable>
            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Yellow</Text>
            </Pressable>
            <Pressable style={styles.tabButton}>
              <Text style={styles.tabText}>Purple</Text>
            </Pressable>
          </ScrollView>
        </View>
      </Animated.View>

      {/* Card movible */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            transform: [
              { translateX: pan.x },
              { translateY: pan.y },
            ],
            backgroundColor: isDark
              ? "rgba(30,30,30,0.6)"
              : "rgba(255,255,255,0.15)",
            borderColor: isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(255,255,255,0.3)",
          },
        ]}
      >
        {/* Barra Mac */}
        <View style={styles.macHeader}>
          <View style={[styles.macDot, { backgroundColor: "#FF5F57" }]} />
          <View style={[styles.macDot, { backgroundColor: "#FEBC2E" }]} />
          <View style={[styles.macDot, { backgroundColor: "#28C840" }]} />
        </View>

        {/* Imagen */}
        <View style={styles.imageContainer}>
          <Pressable
            style={[styles.sideButton, { backgroundColor: currentColor }]}
            onPress={goPrevious}
          >
            <Text style={styles.arrow}>‹</Text>
          </Pressable>

          <Image
            source={wallpapers[currentIndex].image}
            style={styles.image}
          />

          <Pressable
            style={[styles.sideButton, { backgroundColor: currentColor }]}
            onPress={goNext}
          >
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>

        <Text
          style={[
            styles.title,
            { color: isDark ? "#fff" : "#000" },
          ]}
        >
          Wallpaper {currentIndex + 1}
        </Text>

        <Text
          style={[
            styles.description,
            { color: isDark ? "#ccc" : "#555" },
          ]}
        >
          is simply dummy text of the printing and typesetting industry.
        </Text>

        <Pressable
          style={[styles.button, { backgroundColor: currentColor }]}
          onPress={handleSetWallpaper}
        >
          <Text style={styles.buttonText}>Set</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  defaultBackground: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  card: {
    width: 450,
    borderRadius: 30,
    padding: 60,
    paddingTop: 120,
    alignItems: "center",
    position: "absolute",
    top: "30%",
    left: "20%",
    borderWidth: 1,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  macHeader: {
    position: "absolute",
    top: 25,
    left: 30,
    flexDirection: "row",
  },

  macDot: {
    width: 20,
    height: 20,
    borderRadius: 12,
    marginRight: 8,
  },

  imageContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },

  sideButton: {
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
  },

  arrow: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  image: {
    width: 300,
    height: 280,
    borderRadius: 22,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    textAlign: "center",
    marginBottom: 20,
  },

  button: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  transparentCard: {
    width: 1000,
    height: 800,
    borderRadius: 40,
    position: "absolute",
    top: "20%",
    left: "15%",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    zIndex: 0, 
  },

  topBarContainer: {
  width: 1000,
  height: 70,
  backgroundColor: "rgba(120,120,120,0.4)",
  justifyContent: "center",
  marginTop: -460,
},

topBarContent: {
  paddingHorizontal: 20,
  alignItems: "center",
},

tabButton: {
  backgroundColor: "rgba(200,200,200,0.5)",
  paddingVertical: 15,
  paddingHorizontal: 40,
  borderRadius: 30,
  marginRight: 20,
},

tabText: {
  color: "#000",
  fontWeight: "600",
},
});