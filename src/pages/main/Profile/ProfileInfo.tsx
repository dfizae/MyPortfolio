import { MESSAGE } from "../../../constants/Text";

// 프로필의 기본 정보: 이름, 학력, 이메일. 이름 앞 라벨과 연락처는 2026-12-13에 뺐다 (DESIGN.md §9).
export default function ProfileInfo() {
  const messages = [MESSAGE.CERTIFICATE, MESSAGE.EMAIL];
  return (
    <div className="flex flex-col gap-4 text-left lg:gap-3">
      <p className="border-b-[3px] border-line pb-3 text-2xl font-bold text-ink md:text-3xl lg:pb-2">
        {MESSAGE.NAME}
      </p>
      <ul className="flex flex-col gap-3 lg:gap-2">
        {messages.map((message) => (
          <li key={message} className="text-base leading-[1.35] font-normal text-ink">
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
}
