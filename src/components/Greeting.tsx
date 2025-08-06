// components/Greeting.tsx
import React, { FC, useState } from 'react';
import { Text, Button, View } from 'react-native';

interface GreetProps {
  name: string;
}

const Greeting: FC<GreetProps> = ({ name }) => {
  const [greeted, setGreeted] = useState(false);

  return (
    <View>
      <Text testID="greeting-text">Hello {name}!</Text>
      {greeted && <Text testID="response-text">Nice to meet you!</Text>}
      <Button title="Greet" onPress={() => setGreeted(true)} />
    </View>
  );
};

export default Greeting;
