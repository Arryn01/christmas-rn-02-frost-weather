import { Image } from "react-native";

type SnowflakeProps = {
    size?: number;
};

export const Snowflake = ({ size = 10 }: SnowflakeProps) => {
    return (
        <Image source={require('@/assets/images/snowflake.png')} style={{ width: size, height: size }} />
    );
};
