export type ScreenType =
  | 'welcome'
  | 'route-map'
  | 'stop-01-question'
  | 'stop-01-explanation'
  | 'hintergrund-detail'
  | 'stop-02-scan'
  | 'stop-03'
  | 'stop-04'
  | 'stop-05'
  | 'stop-06'
  | 'stop-07'
  | 'stop-08'
  | 'stop-09'
  | 'stop-10'
  | 'archive-reconstructed'
  | 'language-select';

export type RouteId = 'color' | 'identidad' | 'conflicto' | 'custom';

export type LanguageCode = 'ES' | 'EN' | 'VA' | 'FR' | 'DE' | 'IT' | 'RU';

export interface RouteInfo {
  id: RouteId;
  code: string;
  name: string;
  subtitle: string;
  title: string;
  description: string;
  stopsCount: number;
  available: boolean;
  accentColor: string;
  bgSoftColor: string;
  mapGraphic: string;
}

export interface StopMilestone {
  index: number;
  numberStr: string;
  name: string;
  isAvailable: boolean;
  isCompleted: boolean;
  x: number;
  y: number;
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C';
  text: string;
  isCorrect?: boolean;
}

export interface StopQuestion {
  eyebrow: string;
  title: string;
  narrative: string;
  artworkTitle: string;
  artworkImage: string;
  artworkCaption: string;
  question: string;
  instruction: string;
  options: QuestionOption[];
}

export type MultimediaType = 'audio' | 'video' | 'gallery';

export interface MultimediaGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  imageSrc?: string;
}

export interface StopMultimedia {
  type: MultimediaType;
  label: string;
  title: string;
  description: string;
  src?: string;
  durationSeconds?: number;
  galleryItems?: MultimediaGalleryItem[];
}

export interface AdditionalDocumentInfo {
  title: string;
  contextNote: string;
}

export interface ConflictoStopData {
  stopNumber: number;
  numberStr: string;
  screenId: ScreenType;
  title: string;
  artworkPrincipal: string;
  artworkName: string;
  artworkAuthorYear: string;
  artworkImageSrc?: string;
  documentLabel: string;
  documentText: string;
  question: string;
  instruction: string;
  options: QuestionOption[];
  correctKey: 'A' | 'B' | 'C';
  feedbackHeading: string;
  feedbackText: string;
  multimedia: StopMultimedia;
  additionalDocument: AdditionalDocumentInfo;
  nextScreen: ScreenType;
  nextLabel: string;
  nextHint: string;
}
