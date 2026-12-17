import type { Ref } from "react";
import { motion } from "framer-motion";
import { MESSAGE } from "../../../constants/Text";
import { cascade, riseVariants } from "./introVariants";

// 사원증 옆의 소개: 닉네임의 뜻, 학력, 이메일, 개발을 시작한 계기. 도입이 끝나면 위에서부터 한 줄씩 나타난다.
// 닉네임의 뜻은 도입에서 글자가 날아와 앉으므로 움직이지 않고 바로 보인다.
// 이름은 사원증에 있다. 연락처는 2026-12-13에 뺐다 (DESIGN.md §9).
type ProfileInfoProps = { isShown: boolean; meaningRef?: Ref<HTMLParagraphElement> };

export default function ProfileInfo({ isShown, meaningRef }: ProfileInfoProps) {
  return (
    <motion.div
      variants={cascade()}
      initial={false}
      animate={isShown ? "visible" : "hidden"}
      className="flex min-w-0 flex-col gap-5 md:flex-1 lg:gap-4"
    >
      <p ref={meaningRef} className={`flex flex-wrap gap-x-1.5 text-2xl font-bold ${isShown ? "" : "opacity-0"}`}>
        <span className="text-brand">{MESSAGE.HANDLE}</span>
        <span>{MESSAGE.HANDLE_MEANING}</span>
      </p>
      <ul className="flex flex-col gap-2">
        {[MESSAGE.CERTIFICATE, MESSAGE.EMAIL].map((message) => (
          <motion.li key={message} variants={riseVariants} className="text-base">{message}</motion.li>
        ))}
      </ul>
      <motion.div aria-hidden="true" variants={riseVariants} className="h-px bg-line" />
      <p className="flex flex-col gap-2 text-lg font-medium lg:gap-1.5">
        {MESSAGE.MY_DIRECTION_COMMENT.split("\n").map((sentence) => (
          <motion.span key={sentence} variants={riseVariants} className="block">{sentence}</motion.span>
        ))}
      </p>
    </motion.div>
  );
}
