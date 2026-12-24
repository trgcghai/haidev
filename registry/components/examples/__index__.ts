import ImageStackHoverBasic from "./image-stack-hover/image-stack-hover-basic";
import ImageStackHoverToggleable from "./image-stack-hover/image-stack-hover-toggleable";
import CheckboxCheckBasic from "./checkbox-check/checkbox-check-basic";
import CheckboxCheckStates from "./checkbox-check/checkbox-check-states";
import IconSwapBasic from "./icon-swap/icon-swap-basic";
import IconSwapVariants from "./icon-swap/icon-swap-variants";
import PaginationBasic from "./pagination/pagination-basic";
import PaginationFixedPageSize from "./pagination/pagination-fixed-page-size";
import PaginationCustomPageSizes from "./pagination/pagination-custom-page-sizes";
import PaginationMultiplePagesOnly from "./pagination/pagination-multiple-pages-only";
import PaginationHiddenItemCount from "./pagination/pagination-hidden-item-count";
import AudioPlayerStandalone from "./player/audio-player-standalone";
import AudioPlayerControlled from "./player/audio-player-controlled";
import VideoPlayerStandalone from "./player/video-player-standalone";
import VideoPlayerControlled from "./player/video-player-controlled";
import ExpandableCarouselBasic from "./expandable-carousel/expandable-carousel-basic";
import ExpandableCarouselGrayscale from "./expandable-carousel/expandable-carousel-grayscale";
import ExpandableCarouselSquare from "@/registry/components/examples/expandable-carousel/expandable-carousel-square";
import ExpandableCarouselShowAlt from "@/registry/components/examples/expandable-carousel/expandable-carousel-show-alt";

const audioPlayerStandalone = {
  Component: AudioPlayerStandalone,
  source: "registry/components/examples/player/audio-player-standalone.tsx",
};
const audioPlayerControlled = {
  Component: AudioPlayerControlled,
  source: "registry/components/examples/player/audio-player-controlled.tsx",
};
const videoPlayerStandalone = {
  Component: VideoPlayerStandalone,
  source: "registry/components/examples/player/video-player-standalone.tsx",
};
const videoPlayerControlled = {
  Component: VideoPlayerControlled,
  source: "registry/components/examples/player/video-player-controlled.tsx",
};

const paginationBasic = {
  Component: PaginationBasic,
  source: "registry/components/examples/pagination/pagination-basic.tsx",
};

const paginationFixedPageSize = {
  Component: PaginationFixedPageSize,
  source:
    "registry/components/examples/pagination/pagination-fixed-page-size.tsx",
};

const paginationCustomPageSizes = {
  Component: PaginationCustomPageSizes,
  source:
    "registry/components/examples/pagination/pagination-custom-page-sizes.tsx",
};

const paginationMultiplePagesOnly = {
  Component: PaginationMultiplePagesOnly,
  source:
    "registry/components/examples/pagination/pagination-multiple-pages-only.tsx",
};

const paginationHiddenItemCount = {
  Component: PaginationHiddenItemCount,
  source:
    "registry/components/examples/pagination/pagination-hidden-item-count.tsx",
};

const expandableCarousel = {
  Component: ExpandableCarouselBasic,
  source:
    "registry/components/examples/expandable-carousel/expandable-carousel-basic.tsx",
};

const expandableCarouselSquare = {
  Component: ExpandableCarouselSquare,
  source:
    "registry/components/examples/expandable-carousel/expandable-carousel-square.tsx",
};

const expandableCarouselShowAlt = {
  Component: ExpandableCarouselShowAlt,
  source:
    "registry/components/examples/expandable-carousel/expandable-carousel-show-alt.tsx",
};

export const examples = {
  "image-stack-hover": {
    Component: ImageStackHoverBasic,
    source:
      "registry/components/examples/image-stack-hover/image-stack-hover-basic.tsx",
  },
  "image-stack-hover-toggleable": {
    Component: ImageStackHoverToggleable,
    source:
      "registry/components/examples/image-stack-hover/image-stack-hover-toggleable.tsx",
  },
  "checkbox-check": {
    Component: CheckboxCheckBasic,
    source:
      "registry/components/examples/checkbox-check/checkbox-check-basic.tsx",
  },
  "checkbox-check-states": {
    Component: CheckboxCheckStates,
    source:
      "registry/components/examples/checkbox-check/checkbox-check-states.tsx",
  },
  "icon-swap": {
    Component: IconSwapBasic,
    source: "registry/components/examples/icon-swap/icon-swap-basic.tsx",
  },
  "icon-swap-variants": {
    Component: IconSwapVariants,
    source: "registry/components/examples/icon-swap/icon-swap-variants.tsx",
  },
  "expandable-carousel": expandableCarousel,
  "expandable-carousel-grayscale": {
    Component: ExpandableCarouselGrayscale,
    source:
      "registry/components/examples/expandable-carousel/expandable-carousel-grayscale.tsx",
  },
  "expandable-carousel-square": expandableCarouselSquare,
  "expandable-carousel-show-alt": expandableCarouselShowAlt,

  pagination: paginationBasic,
  "pagination-basic": paginationBasic,
  "pagination-fixed-page-size": paginationFixedPageSize,
  "pagination-custom-page-sizes": paginationCustomPageSizes,
  "pagination-multiple-pages-only": paginationMultiplePagesOnly,
  "pagination-hidden-item-count": paginationHiddenItemCount,

  "audio-player": audioPlayerStandalone,
  "audio-player-standalone": audioPlayerStandalone,
  "audio-player-controlled": audioPlayerControlled,

  "video-player": videoPlayerStandalone,
  "video-player-standalone": videoPlayerStandalone,
  "video-player-controlled": videoPlayerControlled,
};
