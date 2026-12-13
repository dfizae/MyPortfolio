import { IMAGE_INFO } from "../../../constants/ImageInfo";

// 프로필 사진. md 이상에서는 기본 정보 왼쪽에 고정 크기로 놓고, 그 아래에서는 가운데에 정사각형으로 놓는다.
export default function ProfileImage() {
  return (
    <div className="aspect-square w-3/4 shrink-0 self-center overflow-hidden rounded-2xl md:aspect-auto md:h-52 md:w-48 md:self-start">
      <img src="/images/pics/ProfilePic.webp" alt={IMAGE_INFO.PROFILE_ALT} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}
