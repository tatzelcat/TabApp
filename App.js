import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import { Text, View, TextInput, Button, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useState } from "react";

// Login Screen
const LoginScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (name && email) {
      navigation.navigate("Tab Navigator", {
        userName: name,
        userEmail: email,
      });
    } else {
      alert("Please enter both name and email");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Screen</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};

const HomeScreen = ({ navigation, route }) => {
  const { userName, userEmail } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      {userName && <Text>Welcome, {userName}!</Text>}
      {userEmail && <Text>Email: {userEmail}</Text>}
      <Button
        title="Go to Profile"
        onPress={() =>
          navigation.navigate("Profile", {
            userName: userName,
            userEmail: userEmail,
          })
        }
      />
    </View>
  );
};

const SettingsScreen = ({ navigation, route }) => {
  const { userName, userEmail } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings Screen</Text>
      {userName && <Text>User: {userName}</Text>}
      {userEmail && <Text>Email: {userEmail}</Text>}
      <Button
        title="Go to Profile"
        onPress={() =>
          navigation.navigate("Profile", {
            userName: userName,
            userEmail: userEmail,
          })
        }
      />
    </View>
  );
};

// Profile Screen - receives route params
const ProfileScreen = ({ navigation, route }) => {
  const { userName, userEmail } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>
      {userName && <Text style={styles.text}>Name: {userName}</Text>}
      {userEmail && <Text style={styles.text}>Email: {userEmail}</Text>}
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab Navigator - receives and passes params to child screens
const TabNavigator = ({ route }) => {
  const { userName, userEmail } = route.params || {};

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Home Page",
          tabBarIcon: ({ color, size }) => {
            return <AntDesign name="home" size={size} color={color} />;
          },
        }}
        initialParams={{ userName, userEmail }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Feather name="settings" size={size} color={color} />;
          },
        }}
        initialParams={{ userName, userEmail }}
      />
    </Tab.Navigator>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Tab Navigator" 
          component={TabNavigator}
          options={({ route }) => ({
            title: `Welcome ${route.params?.userName || 'User'}`,
            headerLeft: null, // Prevents going back to login
          })}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    marginVertical: 5,
  },
});