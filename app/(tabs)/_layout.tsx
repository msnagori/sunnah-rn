import { IcnDuroodTab, IcnMediaTab, IcnMySunnahTab, IcnSunnahTab } from '@/assets/icons';
import { Spacer, Text } from '@/components';
import { colorPrimitives, normalizedSizes } from '@/theme';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const TabView = ({ isFocused, icon, label }: { isFocused: boolean, icon: ReactElement, label: string }): ReactElement => {
    return (<View
      style={[styles.tabIconContainer, isFocused && styles.activeTab]}
    >
      {icon}
      <Spacer height="size5" />
      <Text
        style={styles.label}
        color={isFocused ? "white" : "white70"}
        fontWeight="medium"
        fontSize={"size12"}
      >
        {label}
      </Text>
    </View>)
  }
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: theme.colors.surface,
          headerShown: false,
          tabBarShowLabel: false,
          tabBarInactiveTintColor: '#A8C9B5',
          tabBarBackground: () => (
            <LinearGradient
              colors={['#006838', '#009444', '#006838']}
              style={{ flex: 1 }}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          ),
          tabBarStyle: {
            backgroundColor: 'transparent',
            borderTopWidth: 0,
            elevation: 0,
            height: 65 + insets.bottom,
            paddingBottom: 10 + insets.bottom,
            paddingTop: 10,
          },
          headerStyle: {
            backgroundColor: theme.colors.primary,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          },
          headerTintColor: theme.colors.surface,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 22,
            letterSpacing: 1,
          },
        }}>
        <Tabs.Screen
          name="sunnah"
          options={{
            headerShown: false,

            headerTitle: 'SUNNAH',
            tabBarIcon: ({ focused }) => <TabView isFocused={focused} icon={<IcnSunnahTab
              stroke={
                focused ? colorPrimitives.white : colorPrimitives.white70
              }
            />}
              label="Sunnah"
            />
          }}
        />
        <Tabs.Screen
          name="durood"
          options={{
            headerShown: false,
            title: 'Durood',
            headerTitle: 'DUROOD',

            tabBarIcon: ({ focused }) => <TabView isFocused={focused} icon={<IcnDuroodTab
              fill={
                focused ? colorPrimitives.white : colorPrimitives.white70
              }
            />}
              label="Durood"
            />
          }}
        />
        <Tabs.Screen
          name="media"
          options={{
            headerShown: false,
            title: 'Media',
            headerTitle: 'MEDIA',
            tabBarIcon: ({ focused }) => <TabView isFocused={focused} icon={<IcnMediaTab
              stroke={
                focused ? colorPrimitives.white : colorPrimitives.white70
              }
            />}
              label="Media"
            />
          }}
        />
        <Tabs.Screen
          name="my-sunnah"
          options={{
            headerShown: false,
            title: 'My Sunnah',
            headerTitle: 'MY SUNNAH',
            tabBarIcon: ({ focused }) => <TabView isFocused={focused} icon={<IcnMySunnahTab
              stroke={
                focused ? colorPrimitives.white : colorPrimitives.white70
              }
            />}
              label="My Sunnah"
            />
          }}
        />
        {/* <Tabs.Screen
          name="favourites"
          options={{
            href: null,
            headerShown: false,
          }}
        /> */}
      </Tabs>
    </View>
  );
}
const styles = StyleSheet.create({
  tabIconContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: normalizedSizes.size48,
    aspectRatio: 2,
    paddingTop: normalize(10),
  },
  activeTab: {
    backgroundColor: colorPrimitives["colorE2E8F0"], // colorF1F5F9
    height: normalizedSizes.size48,
    aspectRatio: 2,
  },
  label: {},
})