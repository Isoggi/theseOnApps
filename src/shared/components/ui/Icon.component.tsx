const Chevron = (text: string, className?: string) => {
  return <text className={`${className}`}>{text}</text>;
};

const ChevronUp = Chevron("▲");
const ChevronDown = Chevron("▼");
const ChevronLeft = Chevron("❮");
const ChevronRight = Chevron("❯");

export { ChevronUp, ChevronDown, ChevronLeft, ChevronRight };
