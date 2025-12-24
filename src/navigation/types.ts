export type AuthStackParamList = {
  Welcome: undefined;
  Preferences: undefined;
  Taste: undefined;
};

export type MainTabParamList = {
  Discover: undefined;
  Matches: undefined;
  Chat: undefined;
  Movies: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;

  FiltersSheet: undefined;
  MoviePickerSheet: { mode?: "top5" | "invite" } | undefined;
  WatchInviteModal: { userId: string; movieId?: string };
  ReportFlow: { targetUserId: string };
};
