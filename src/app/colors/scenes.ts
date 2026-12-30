export interface Scene {
  id: 'indoor' | 'outdoor';
  label: string;
  /** Photo and wall cut-out; absent until the scene's image is ready. */
  image?: {
    src: string;
    wallMask: string;
    aspectRatio: string;
    alt: string;
  };
}

export const SCENES: Scene[] = [
  {
    id: 'indoor',
    label: 'Indoor',
    image: {
      src: '/colors/living-room.jpg',
      wallMask: '/colors/living-room-wall-mask.png',
      aspectRatio: '1200 / 1059',
      alt: 'Living room with the wall painted in the selected colour',
    },
  },
  {
    id: 'outdoor',
    label: 'Outdoor',
    image: {
      src: '/colors/house.jpg',
      wallMask: '/colors/house-wall-mask.png',
      aspectRatio: '1 / 1',
      alt: 'House exterior with the walls painted in the selected colour',
    },
  },
];
