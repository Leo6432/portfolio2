
export interface Video {
  id: number;
  title: string;
  youtubeId: string | null;
}

export interface Review {
  id: number;
  channelName: string | null;
  rating: number | null; // Note: should be between 1 and 5
  message: string | null;
  videoId: number | null; // Corresponds to the id of a video in VIDEOS
}
