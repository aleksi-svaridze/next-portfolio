import { StaticImageData } from "next/image";

export interface IWebAppItems {
  id: number;
  title: string;
  description: string;
  image: StaticImageData | string;
  liveUrl: string;
  gitUrl: string;
  progress: boolean;
}
