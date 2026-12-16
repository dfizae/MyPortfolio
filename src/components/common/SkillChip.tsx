type SkillChipProps = {
  name: string;
  icon?: string;
  tint?: string; // 그 기술의 색을 연하게 칠한 바탕 클래스. 없으면 옅은 회색
  size?: "sm" | "md";
};

const SIZE_CLASS = {
  sm: { chip: "gap-1.5 px-3 py-1 text-sm", icon: "size-4" },
  md: { chip: "gap-2 px-4 py-2 text-base", icon: "size-5" },
};

// 기술 이름 하나를 담는 칩. 브라우저 자동 번역이 기술 이름을 바꾸지 않게 막는다.
// Projects의 기술 목록은 sm, Skills 섹션은 md로 쓴다 (DESIGN.md §7 기술 칩).
export default function SkillChip({ name, icon, tint = "bg-ink/5", size = "sm" }: SkillChipProps) {
  return (
    <li translate="no" className={`flex items-center rounded-lg text-ink ${SIZE_CLASS[size].chip} ${tint}`}>
      {/* 기술 이름이 바로 옆에 있어 아이콘은 장식으로 둔다. */}
      {icon && <img src={icon} alt="" loading="lazy" className={`object-contain ${SIZE_CLASS[size].icon}`} />}
      {name}
    </li>
  );
}
