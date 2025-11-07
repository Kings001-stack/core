import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '@/services/supabase/client';
import { Button } from '@/components/common/Button';

export default function SignUpScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      Alert.alert('Sign Up Failed', error.message);
    } else {
      Alert.alert('Success', 'Account created! Please check your email to verify.');
    }
    setLoading(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-core-neutral-900 px-6">
      <View className="flex-1 justify-center">
        <Text className="text-5xl font-bold text-center mb-2">🔥</Text>
        <Text className="text-3xl font-bold text-core-indigo-500 text-center mb-2">
          CORE
        </Text>
        <Text className="text-base text-core-neutral-600 dark:text-core-neutral-400 text-center mb-12">
          Start your recovery journey today
        </Text>

        <View className="space-y-4">
          <TextInput
            className="bg-core-neutral-100 dark:bg-core-neutral-800 px-4 py-4 rounded-xl text-base"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            className="bg-core-neutral-100 dark:bg-core-neutral-800 px-4 py-4 rounded-xl text-base"
            placeholder="Password (min. 6 characters)"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Button title="Create Account" onPress={handleSignUp} loading={loading} fullWidth />

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text className="text-core-indigo-500 text-center mt-4">
              Already have an account? Sign in
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
