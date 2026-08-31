export interface VideoProject {
  id: string;
  number: string;
  title: string;
  category: "Edit" | "Campaign" | "Creator" | "Promo" | "Launch";
  duration: string;
  year: string;
  description: string;
  tags: string[];
  previewVideoUrl: string;
  fullVideoUrl: string;
  thumbnailUrl: string;
  /** Native aspect ratio of the actual video file — cards/modal size themselves accordingly. */
  aspectRatio: "9:16" | "16:9";
}

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: "01",
    number: "01",
    title: "Before / After",
    category: "Edit",
    duration: "00:43",
    year: "2025",
    description: "A raw-to-final short edit built around rhythm, motion, and an immediate hook.",
    tags: ["Before / After", "Short-form", "Pacing"],
    previewVideoUrl: "/videos/01.mp4",
    fullVideoUrl: "/videos/01.mp4",
    thumbnailUrl: "/thumbnails/01.jpg",
    aspectRatio: "9:16"
  },
  {
    id: "02",
    number: "02",
    
    title: "Made to Move",
    category: "Campaign",
    duration: "00:36",
    year: "2025",
    description: "A campaign cut with cinematic momentum, built to make a new idea feel tangible.",
    tags: ["Campaign", "Cinematic", "Story"],
    previewVideoUrl: "/videos/02.mp4",
    fullVideoUrl: "/videos/02.mp4",
    thumbnailUrl: "/thumbnails/02.jpg",
    aspectRatio: "9:16"
  },
  {
    id: "03",
    number: "03",
    title: "The Cut",
    category: "Creator",
    duration: "00:45",
    year: "2025",
    description: "A creator edit that turns a simple talking-head moment into something worth staying for.",
    tags: ["Creator", "Pacing", "Motion"],
    previewVideoUrl: "/videos/03.mp4",
    fullVideoUrl: "/videos/03.mp4",
    thumbnailUrl: "/thumbnails/03.jpg",
    aspectRatio: "9:16"
  },
  {
    id: "04",
    number: "04",
    title: "The Glow Up",
    category: "Promo",
    duration: "00:28",
    year: "2025",
    description: "A clean social promo shaped from raw footage into a more polished visual world.",
    tags: ["Promo", "Social", "Polish"],
    previewVideoUrl: "/videos/04.mp4",
    fullVideoUrl: "/videos/04.mp4",
    thumbnailUrl: "/thumbnails/04.jpg",
    aspectRatio: "9:16"
  },
  {
    id: "05",
    number: "05",
    title: "Launch in Motion",
    category: "Launch",
    duration: "00:26",
    year: "2025",
    description: "A fast, focused launch film where the motion does the explaining.",
    tags: ["Launch", "Motion", "Energy"],
    previewVideoUrl: "/videos/06.mp4",
    fullVideoUrl: "/videos/06.mp4",
    thumbnailUrl: "/thumbnails/06.jpg",
    aspectRatio: "16:9"
  }
];

export const TOTAL_VIDEOS = VIDEO_PROJECTS.length;
