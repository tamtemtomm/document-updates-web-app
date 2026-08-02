export type InputDocumentTextProps = {
  left: number;
  top: number;
  width: number;
  height: number;
  textSize: number;
  zoom?: number;
  value: string;
  onChange: (value: string) => void;
  bold?: boolean;
  textAlign?: "left" | "center" | "right";
};

export type InputListProps = InputDocumentTextProps & {
  key: string;
};