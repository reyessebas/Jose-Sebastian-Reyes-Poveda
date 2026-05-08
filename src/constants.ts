/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Movie {
  id: string;
  title: string;
  genre: string;
  logline: string;
  imageUrl: string;
}

export const MOVIES: Movie[] = [
  {
    id: "1",
    title: "NEON\nDREAMS",
    genre: "Sci-Fi Thriller",
    logline: "In a city that never sleeps, memories are the only currency left. One man discovers a secret that could bankrupt the soul.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJo5kFl-F9sshg3j98peSjCuXus1ODOk32llARHSb4ZbV3WDDAlRO4zJ9opsMUWuagdzrcBhGlAsv2ep7sPqvM4N5IjxeSWIEDiTA3ri7vWDc-fZS90E2R67bydx7eO7r412LUneQHJSvifJH-7taVYvScB80Jozl-eOBsUCmQ2m81XkY9NvJuo383R5loOOdz2YH__f9MGWTVVsoNda1lxfHkIXccEeWA9_CuKMnN0PYSud1wDDSFHw5h_2lzaiaFIehJ4g39Lkk",
  },
  {
    id: "2",
    title: "BEYOND THE\nHORIZON",
    genre: "Space Epic",
    logline: "When an experimental warp drive strands a crew in a galaxy of giants, survival means rethinking what it means to be human.",
    imageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=2072",
  },
  {
    id: "3",
    title: "SILENT\nECHO",
    genre: "Psychological Noir",
    logline: "A detective with the ability to hear the last words of the deceased finds himself hunting a killer who doesn't make a sound.",
    imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1925",
  }
];
