"use client";

type DateFieldProps = {
  id: string;
  /** "YYYY-MM-DD". 아직 고르지 않았으면 빈 글자 */
  value: string;
  onChange: (value: string) => void;
};

function label(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return day ? `${year}년 ${month}월 ${day}일` : "날짜 고르기";
}

/**
 * 날짜 칸. 브라우저는 기기 언어에 따라 월·일·년으로 보이기도 해서, 글자는 늘 "년 월 일"로 따로 적고
 * 그 위에 투명한 날짜 칸을 겹쳐 기기의 달력이 열리게 한다.
 */
export function DateField({ id, value, onChange }: DateFieldProps) {
  return (
    <div className="relative flex min-h-14 w-full items-center justify-between gap-2 rounded-xl border border-shade bg-paper px-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
      <span aria-hidden="true" className={`whitespace-nowrap ${value ? "" : "text-shade"}`}>
        {label(value)}
      </span>
      <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 6h14v14H5zM5 10.5h14M9 3.5V8M15 3.5V8" />
      </svg>
      <input
        id={id}
        type="date"
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onClick={(event) => {
          // 휴대폰은 누르면 저절로 열린다. 컴퓨터는 달력 그림을 눌러야 열려서, 칸 어디를 눌러도 열리게 한다.
          if (!window.matchMedia("(hover: hover)").matches) return;
          try {
            event.currentTarget.showPicker();
          } catch {
            // 열지 못하는 브라우저에서는 숫자로 적는다.
          }
        }}
        className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
      />
    </div>
  );
}
