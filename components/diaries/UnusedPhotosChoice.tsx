import { Choice } from "@/components/ui/Choice";
import type { UnusedPhotos } from "@/lib/upload-options";

type UnusedPhotosChoiceProps = {
  label: string;
  value: UnusedPhotos;
  onChange: (value: UnusedPhotos) => void;
};

/** 일기에서 빠지는 사진을 사진첩에 둘지 지울지 고른다. 실수해도 사진을 잃지 않게 "사진 보관"이 먼저다. */
export function UnusedPhotosChoice({ label, value, onChange }: UnusedPhotosChoiceProps) {
  return (
    <fieldset className="mt-5">
      <legend className="mb-2 block font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        <Choice name="unused" value="keep" current={value === "keep"} onChange={() => onChange("keep")}>
          사진 보관
        </Choice>
        <Choice name="unused" value="delete" current={value === "delete"} onChange={() => onChange("delete")}>
          사진 삭제
        </Choice>
      </div>
      <p className="mt-2 text-shade">
        {value === "keep" ? "사진첩에는 그대로 있어요." : "사진첩에서도 사라지고 되돌릴 수 없어요."}
      </p>
    </fieldset>
  );
}
