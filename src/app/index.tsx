import { StyleSheet } from 'react-native';

import { AppText } from '@/components/app_text';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text_field';
import { useTheme } from '@/theme';
import { useState } from 'react';

export default function Index() {
  
  const { colors } = useTheme();

  const [value, setValue] = useState('');
  
  return (
    <Screen> 

      <AppText variant="title" color="text">Hello World</AppText>

      <Button title="Click me" onPress={() => {}} variant="primary" size="medium" />

      <TextField label={"Field"} value={value} onChangeText={setValue} />

    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
