import {
  IcnEbook,
  IcnEyeWhite,
  IcnGallery,
  IcnHeadphone,
  IcnHeartSelected,
  IcnPlayWhite,
} from "@/assets/icons";
import { Spacer, Text, View } from "@/components";
import { CustomHeader } from "@/components/CustomHeader";
import { EmptyState } from "@/components/EmptyState";
import { ImageCard } from "@/components/ImageCard";
import { SearchBox } from "@/components/SearchBox";
import { useDebounce } from "@/hooks/useDebounce";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { playTrack } from "@/store/playerSlice";
import { toggleFavourite } from "@/store/slices/favouriteSlice";
import theme from "@/theme/theme";
import { normalize } from "@/utils";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { styles } from "./Favourites.styles";

type MediaType = "audio" | "ebook" | "gallery";
export default function Favourites() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<MediaType>("audio");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  const { items: allFavourites, loading } = useAppSelector(
    (state) => state.favourite,
  );

  const filteredItems = allFavourites[activeTab].filter(
    (item) =>
      item.title?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      item.description?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      item.author?.toLowerCase().includes(debouncedSearch.toLowerCase()),
  );
  const handleUnfavourite = (item: any, type: MediaType) => {
    dispatch(toggleFavourite({ item, type }));
  };

  const handlePlayAudio = (item: any) => {
    if (item.fileUrl) {
      dispatch(
        playTrack({
          id: item.id,
          title: item.title,
          artist: item.author || "Sunnah",
          description: item.description,
          durationString: item.duration,
          fileUrl: item.fileUrl,
          localPath: item.localPath,
        }),
      );
    }
  };

  const handleOpenEbook = (item: any) => {
    router.push({
      pathname: "/pdf-viewer",
      params: {
        fileUrl: item.localPath || item.fileUrl,
        title: item.title,
        id: item.id,
      },
    });
  };

  const renderAudioItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={itemStyles.audioCard}
      onPress={() => handlePlayAudio(item)}
    >
      <TouchableOpacity
        style={itemStyles.playButton}
        onPress={() => handlePlayAudio(item)}
      >
        <IcnPlayWhite />
      </TouchableOpacity>
      <View style={itemStyles.infoContainer}>
        <Text
          fontFamily="AppleChancery"
          style={itemStyles.title}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text style={itemStyles.author} numberOfLines={1}>
          {item.description?.length > 0 ? item.description : "N/A"}
        </Text>
        <Text style={itemStyles.duration}>{item.duration}</Text>
      </View>
      <TouchableOpacity
        style={itemStyles.heartButton}
        onPress={() => handleUnfavourite(item, "audio")}
        hitSlop={10}
      >
        <IcnHeartSelected />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderEbookItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={itemStyles.ebookCard}
      onPress={() => handleOpenEbook(item)}
    >
      <TouchableOpacity
        style={itemStyles.readButton}
        onPress={() => handleOpenEbook(item)}
      >
        <IcnEyeWhite />
      </TouchableOpacity>
      <View style={itemStyles.infoContainer}>
        <Text
          fontFamily="AppleChancery"
          style={itemStyles.title}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text style={itemStyles.author} numberOfLines={1}>
          {item.description?.length > 0 ? item.description : "N/A"}
        </Text>
        {item.totalPDFPages ? (
          <Text style={itemStyles.pages}>{item.totalPDFPages} pages</Text>
        ) : null}
      </View>
      <TouchableOpacity
        style={itemStyles.heartButton}
        onPress={() => handleUnfavourite(item, "ebook")}
        hitSlop={10}
      >
        <IcnHeartSelected fill={theme.colors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderGalleryItem = ({ item }: { item: any }) => (
    <ImageCard
      id={item.id}
      title={item.title}
      imageUrl={item.thumbnailUrl || item.imageUrl}
      isFavourite={true}
      onFavouritePress={() => handleUnfavourite(item, "gallery")}
      onPress={() => router.push(`/fav-gallery-detail/${item.id}` as any)}
    />
  );

  const TabButton = ({ type, label }: { type: MediaType; label: string }) => {
    const isActive = activeTab === type;
    const renderIcon = () => {
      const color = isActive ? "#fff" : "#99A1AF";
      switch (type) {
        case "audio":
          return (
            <IcnHeadphone
              width={normalize(18)}
              height={normalize(18)}
              stroke={color}
            />
          );
        case "ebook":
          return (
            <IcnEbook
              width={normalize(18)}
              height={normalize(18)}
              stroke={color}
            />
          );
        case "gallery":
          return (
            <IcnGallery
              width={normalize(18)}
              height={normalize(18)}
              fill={color}
            />
          );
      }
    };

    return (
      <TouchableOpacity
        style={[styles.tabButton, isActive && styles.tabButtonActive]}
        onPress={() => setActiveTab(type)}
        activeOpacity={0.7}
      >
        {renderIcon()}
        <Spacer width="size8" />
        <Text
          fontWeight="medium"
          style={[styles.tabText, isActive && styles.tabTextActive]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="FAVOURITES" />

      <View style={styles.segmentedControl}>
        <TabButton type="audio" label="Audio" />
        <TabButton type="ebook" label="E-Books" />
        <TabButton type="gallery" label="Gallery" />
      </View>

      <View style={styles.content}>
        <SearchBox
          variant="light"
          placeholder={`Search ${activeTab} favourites...`}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Spacer height="size16" />

        {loading ? (
          <View style={itemStyles.centered}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : (
          <FlatList
            key={activeTab}
            data={filteredItems}
            keyExtractor={(item) => `${activeTab}-${item.id}`}
            numColumns={activeTab === "gallery" ? 2 : 1}
            contentContainerStyle={itemStyles.list}
            renderItem={
              activeTab === "audio"
                ? renderAudioItem
                : activeTab === "ebook"
                  ? renderEbookItem
                  : renderGalleryItem
            }
            ListEmptyComponent={
              <EmptyState message={`No ${activeTab} favourites found.`} />
            }
          />
        )}
      </View>
    </View>
  );
}

const itemStyles = StyleSheet.create({
  list: {
    paddingHorizontal: normalize(16),
    paddingBottom: normalize(100),
    flexGrow: 1,
  },
  audioCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  ebookCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: theme.colors.secondary,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  playButton: {
    width: normalize(50),
    height: normalize(50),
    borderRadius: normalize(25),
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.m,
  },
  readButton: {
    width: normalize(50),
    height: normalize(50),
    borderRadius: normalize(25),
    backgroundColor: theme.colors.secondary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.m,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: normalize(18),
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  author: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
    marginBottom: 4,
  },
  duration: {
    fontSize: normalize(12),
    color: theme.colors.text.secondary,
  },
  pages: {
    fontSize: normalize(12),
    color: theme.colors.text.secondary2,
  },
  heartButton: {
    padding: 8,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
