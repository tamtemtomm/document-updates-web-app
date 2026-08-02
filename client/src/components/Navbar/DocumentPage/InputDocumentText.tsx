import type { InputDocumentTextProps } from "../../../types/createDocumentPayload";

const InputDocumentText = ({
  left,
  top,
  width,
  height,
  textSize,
  zoom = 1,
  value,
  onChange,
  bold = false,
  textAlign = "center",
}: InputDocumentTextProps) => {
  const isFilled = value.trim() !== "";

  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        absolute
        bg-white/80
        px-1
        font-normal
        text-black
        outline-none

        border-[1.5px]

        focus:border-black
      "
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        height: `${height}%`,
        fontFamily: "Tahoma",
        fontSize: `${textSize * zoom}px`,
        fontWeight: `${bold ? "bold" : "normal"}`,
        textAlign: `${textAlign}`,

        // Red when empty, black when filled
        borderColor: isFilled ? "blue" : "red",
      }}
    />
  );
};

export default InputDocumentText;
