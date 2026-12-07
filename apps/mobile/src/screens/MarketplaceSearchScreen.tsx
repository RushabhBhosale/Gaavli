import { useEffect, useRef, useState } from "react";
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";
import type { TextInput } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAppStore } from "../store";
import { messages } from "../i18n";
import { toHomeListing } from "../data/listings";
import { useMarketplaceListings } from "../listings";
import { useListingClock } from "../hooks/useListingClock";
import { theme } from "../theme";
import {
  Button,
  ErrorMessage,
  OfflineBanner,
  SkeletonList,
  StateMessage,
} from "../components/ui";
import { AppHeader, HeaderSearch } from "../components/AppHeader";
import { MarketplaceListingCard } from "../components/dashboard/MarketplaceListingCard";
import { d } from "../components/dashboard/primitives";
import { produceVoiceHints, spokenSearch } from "../data/voiceSearch";
import { useVoiceSearch } from "../hooks/useVoiceSearch";
import {
  VoiceMicButton,
  voiceErrorText,
  voiceStatusText,
} from "../components/VoiceMicButton";

const VOICE_HINTS = produceVoiceHints();

// The one place to search the Marketplace. Everything shows right here as you
// type: what is on sale, and below it what is sold out or expired. Nothing
// sends you back to another screen.
export default function MarketplaceSearchScreen() {
  const router = useRouter();
  const { language, offline } = useAppStore();
  const t = messages(language);
  const input = useRef<TextInput>(null);
  const incoming = useLocalSearchParams<{ q?: string }>();
  const [text, setText] = useState((incoming.q ?? "").trim());
  const [search, setSearch] = useState(text);
  useEffect(() => {
    const timer = setTimeout(() => setSearch(text.trim()), 200);
    return () => clearTimeout(timer);
  }, [text]);
  const now = useListingClock();
  const available = useMarketplaceListings(search, "all");
  const unavailable = useMarketplaceListings(search, "all", "unavailable");
  const activeListings = Array.from(
    new Map(
      (available.data?.pages.flatMap((page) => page.listings) ?? [])
        .filter(
          (listing) =>
            listing.expiresAt === null || Date.parse(listing.expiresAt) > now,
        )
        .map((listing) => [listing.id, toHomeListing(listing, now)]),
    ).values(),
  );
  const activeIds = new Set(activeListings.map((listing) => listing.id));
  const unavailableListings = Array.from(
    new Map(
      (unavailable.data?.pages.flatMap((page) => page.listings) ?? [])
        .filter((listing) => !activeIds.has(listing.id))
        .map((listing) => [listing.id, toHomeListing(listing, now)]),
    ).values(),
  );
  const loading = (feed: typeof available) =>
    !offline && feed.isPending && !feed.isError;
  const sections = [
    {
      key: "active",
      title: t.marketplaceActiveListings,
      data: activeListings,
      feed: available,
      unavailable: false,
    },
    {
      key: "unavailable",
      title: t.marketplaceUnavailableListings,
      data: unavailableListings,
      feed: unavailable,
      unavailable: true,
    },
  ].filter(
    (section) =>
      section.data.length > 0 ||
      loading(section.feed) ||
      (section.feed.isError && !offline),
  );
  const voice = useVoiceSearch({
    language,
    scope: "search-marketplace",
    hints: VOICE_HINTS,
    onResult: (transcript) => {
      const spoken = spokenSearch(transcript, language, "marketplace");
      if (spoken.text) setText(spoken.text);
    },
  });
  const note =
    voiceStatusText(t, voice.status) ?? voiceErrorText(t, voice.error);
  function close() {
    if (router.canGoBack()) router.back();
    else router.replace("/marketplace");
  }
  return (
    <View style={s.safe}>
      <AppHeader
        title={t.marketplace}
        tone="marketplace"
        onBack={close}
        back="/marketplace"
      >
        <HeaderSearch
          inputRef={input}
          autoFocus
          label={t.search}
          placeholder={t.marketplaceSearchPlaceholder}
          value={text}
          onChangeText={(value) => {
            if (voice.status !== "idle") voice.cancel();
            voice.clearError();
            setText(value);
          }}
          right={
            <>
              {text ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t.searchClear}
                  hitSlop={8}
                  onPress={() => {
                    setText("");
                    input.current?.focus();
                  }}
                >
                  <Ionicons
                    accessible={false}
                    name="close-circle"
                    size={20}
                    color={theme.colors.inactive}
                  />
                </Pressable>
              ) : null}
              <VoiceMicButton
                status={voice.status}
                onStart={voice.start}
                onFinish={voice.finish}
                onCancel={voice.cancel}
                t={t}
              />
            </>
          }
        />
      </AppHeader>
      {offline && (
        <OfflineBanner
          message={
            available.data || unavailable.data
              ? t.listingsOffline
              : t.listingsOfflineEmpty
          }
        />
      )}
      {!!note && (
        <Text accessibilityLiveRegion="polite" style={s.note}>
          {note}
        </Text>
      )}
      <SectionList
        sections={sections}
        stickySectionHeadersEnabled={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        renderSectionHeader={({ section }) =>
          sections.length > 1 && section.data.length ? (
            <Text accessibilityRole="header" style={s.sectionTitle}>
              {section.title}
            </Text>
          ) : null
        }
        ListEmptyComponent={
          <View accessibilityLiveRegion="polite" style={s.empty}>
            <StateMessage
              icon={offline ? "cloud-offline-outline" : "basket-outline"}
              title={
                offline
                  ? t.listingsOfflineEmpty
                  : search
                    ? t.noListingMatches
                    : t.noListings
              }
            />
          </View>
        }
        renderSectionFooter={({ section }) => (
          <View style={s.sectionFooter}>
            {section.feed.isError && !offline && (
              <>
                <ErrorMessage message={t.listingsFailed} />
                <Button secondary onPress={() => void section.feed.refetch()}>
                  {t.retry}
                </Button>
              </>
            )}
            {!section.data.length &&
              !offline &&
              section.feed.isPending &&
              !section.feed.isError && (
                <SkeletonList rows={4} label={t.listingsLoading} />
              )}
            {section.feed.hasNextPage && (
              <Button
                secondary
                disabled={offline || section.feed.isFetching}
                loading={section.feed.isFetchingNextPage}
                onPress={() => void section.feed.fetchNextPage()}
              >
                {t.marketplaceShowMore}
              </Button>
            )}
          </View>
        )}
        renderItem={({ item, section }) => (
          <MarketplaceListingCard
            listing={item}
            language={language}
            unavailable={section.unavailable}
            onPress={() =>
              router.push({
                pathname: "/product/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  content: { ...d.content, gap: 8 },
  note: {
    ...theme.type.caption,
    color: theme.colors.saffronText,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  sectionTitle: {
    color: theme.colors.heading,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "700",
    paddingTop: 16,
    paddingBottom: 4,
  },
  sectionFooter: { gap: 12 },
  empty: { paddingVertical: 24 },
});
