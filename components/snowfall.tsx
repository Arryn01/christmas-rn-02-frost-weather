import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Image, StyleSheet, useWindowDimensions, View } from "react-native";

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

type FlakeConfig = {
    x: number;
    size: number;
    duration: number;
    delay: number;
    sway: number;
    opacity: number;
    spin: number;
};

const makeFlake = (initial: boolean): FlakeConfig => {
    const duration = rand(10000, 20000);

    return {
        x: Math.random(),
        size: rand(6, 14),
        duration,
        delay: initial ? rand(0, duration) : 0,
        sway: rand(10, 30),
        opacity: rand(0.5, 1),
        spin: rand(-1, 1),
    };
};

function FallingFlake({ width, height, image }: {width: number, height: number, image: any}) {
    
    const progress = useRef(new Animated.Value(0)).current;
    const [flake, setFlake] = useState(() => makeFlake(true))

    useEffect(() => {
        progress.setValue(0);
        const anim = Animated.timing(progress, {
            toValue: 1,
            duration: flake.duration,
            delay: flake.delay,
            easing: Easing.linear,
            useNativeDriver: true,
        });

        anim.start(({ finished }) => finished && setFlake(makeFlake(false)));

        return () => anim.stop();

    }, [flake, progress])

    const translateY = progress.interpolate({
        inputRange: [0, 1],
        outputRange: [-flake.size, height + flake.size],
    });

    const translateX = progress.interpolate({
        inputRange: [0, 0.25, 0.5, 0.75, 1],
        outputRange: [0, flake.sway, 0, -flake.sway, 0],
    });

    const rotate = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', `${flake.spin * 360}deg`],
    });

    return (
        <Animated.View
        style={{
            position: 'absolute',
            left: flake.x * width,
            top: 0,
            transform: [{ translateX }, { translateY }, { rotate }],
            opacity: flake.opacity,
        }}
        >

        <Image source={image} style={{ width: flake.size, height: flake.size }} />

        </Animated.View>
    );
}

export function Snowfall({ count = 40, image }: { count?: number, image: any }) {
    
    const { width, height } = useWindowDimensions();

    return (
        <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none'}]}>
            {Array.from({ length: count }).map((_, i) => (
                <FallingFlake key={i} width={width} height={height} image={image} />
            ))}
        </View>
    )

}
