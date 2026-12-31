import { PhotosView } from "@/components/photos/PhotosView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "나이별 사진",
  description: "솜뭉치 시절부터 지금까지, 포메라니안 차돌이의 사진을 나이별로 모았어요.",
  path: "/photos/age",
});

export default function PhotosByAgePage() {
  return <PhotosView byAge />;
}
