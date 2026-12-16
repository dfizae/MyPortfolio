import { motion } from "framer-motion";
import { MESSAGE } from "../../../constants/Text";
import { cascade, riseVariants } from "./introVariants";

// 사원증 옆의 소개: 학력, 이메일, 개발을 시작한 계기. 도입이 끝나면 위에서부터 한 줄씩 나타난다.
// 이름은 사원증에 있다. 연락처는 2026-12-13에 뺐다 (DESIGN.md §9).
export default function ProfileInfo({ isShown }: { isShown: boolean }) {
  return (
    <motion.div
      variants={cascade()}
      initial={false}
      animate={isShown ? "visible" : "hidden"}
      className="flex min-w-0 flex-col gap-5 md:flex-1"
    >
      <ul className="flex flex-col gap-2">
        {[MESSAGE.CERTIFICATE, MESSAGE.EMAIL].map((message) => (
          <motion.li key={message} variants={riseVariants} className="text-base">{message}</motion.li>
        ))}
      </ul>
      <motion.div aria-hidden="true" variants={riseVariants} className="h-px bg-line" />
      <p className="flex flex-col gap-2 text-lg font-medium">
        {MESSAGE.MY_DIRECTION_COMMENT.split("\n").map((sentence) => (
          <motion.span key={sentence} variants={riseVariants} className="block">{sentence}</motion.span>
        ))}
      </p>
    </motion.div>
  );
}
