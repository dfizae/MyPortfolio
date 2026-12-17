import { IMAGE_INFO } from "../../../constants/ImageInfo";

// 사원증에 넣는 프로필 사진.
export default function ProfileImage() {
  return (
    <div className="h-52 w-48 overflow-hidden rounded-lg lg:h-44 lg:w-40">
      <img src="/images/pics/ProfilePic.webp" alt={IMAGE_INFO.PROFILE_ALT} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}
