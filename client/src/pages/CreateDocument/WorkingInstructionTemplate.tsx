import { useState } from "react";
import InputDocumentText from "../../components/Navbar/DocumentPage/InputDocumentText";
import ikmdTemplate from "../../assets/FileTemplates/IKMD Template.jpg";
import type { InputListProps } from "../../types/document";

type WorkingInstructionTemplateProps = {
  zoom: number;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
};

const WorkingInstructionTemplate = ({
  zoom,
  onClick,
}: WorkingInstructionTemplateProps) => {
  const [documentNo, setDocumentNo] = useState("IKMD-");
  const [documentTitle, setDocumentTitle] = useState("Outgoing Inspection");
  const [rev, setRev] = useState("0");
  const [issueDate, setIssueDate] = useState("01-Jan-26");
  const [effDate, setEffDate] = useState("02-Jan-26");
  const [modelDepartment, setModelDepartment] = useState("Biomedical");
  const [modelProduct, setModelProduct] = useState("MCO-173");
  const [partAssy, setPartAssy] = useState("Part Assy");
  const [partNo, setPartNo] = useState("-");
  const [supplier, setSupplier] = useState("-");
  const [supplierPNo, setSupplierPNo] = useState("-");
  const [department, setDepartment] = useState("-");

  const inputListConfig: InputListProps[] = [
    {
      key: "documentTitle",
      left: 1.9,
      top: 7,
      width: 29.7,
      height: 7.2,
      textSize: 15,
      value: documentTitle,
      onChange: setDocumentTitle,
      bold: true,
    },
    {
      key: "documentNo",
      left: 8,
      top: 14.1,
      width: 10.6,
      height: 2,
      textSize: 7,
      value: documentNo,
      onChange: setDocumentNo,
    },
    {
      key: "rev",
      left: 8,
      top: 15.8,
      width: 10.6,
      height: 2.4,
      textSize: 7,
      value: rev,
      onChange: setRev,
    },
    {
      key: "issueDate",
      left: 8,
      top: 18.1,
      width: 10.6,
      height: 2.4,
      textSize: 7,
      value: issueDate,
      onChange: setIssueDate,
    },
    {
      key: "effDate",
      left: 8,
      top: 20.3,
      width: 10.6,
      height: 2.2,
      textSize: 7,
      value: effDate,
      onChange: setEffDate,
    },
    {
      key: "modelDepartment",
      left: 18.5,
      top: 15.8,
      width: 13.1,
      height: 2.5,
      textSize: 9,
      value: modelDepartment,
      onChange: setModelDepartment,
    },

    {
      key: "modelProduct",
      left: 18.5,
      top: 18.1,
      width: 13.1,
      height: 4.4,
      textSize: 7,
      value: modelProduct,
      onChange: setModelProduct,
    },

    {
      key: "modelProduct",
      left: 18.5,
      top: 18.1,
      width: 13.1,
      height: 4.4,
      textSize: 7,
      value: modelProduct,
      onChange: setModelProduct,
    },

    {
      key: "partAssy",
      left: 39.1,
      top: 14.1,
      width: 9.15,
      height: 1.85,
      textSize: 7,
      value: partAssy,
      onChange: setPartAssy,
    },

    {
      key: "partNo",
      left: 39.1,
      top: 15.8,
      width: 9.15,
      height: 2.4,
      textSize: 7,
      value: partNo,
      onChange: setPartNo,
    },

    {
      key: "supplier",
      left: 39.1,
      top: 18.1,
      width: 9.15,
      height: 2.4,
      textSize: 7,
      value: supplier,
      onChange: setSupplier,
    },

    {
      key: "supplierPNo",
      left: 39.1,
      top: 20.3,
      width: 9.15,
      height: 2.2,
      textSize: 7,
      value: supplierPNo,
      onChange: setSupplierPNo,
    },

    {
      key: "department",
      left: 77.5,
      top: 4.6,
      width: 20.7,
      height: 2.4,
      textSize: 6,
      value: department,
      onChange: setDepartment,
      bold: true,
      textAlign: "left",
    },
  ];

  return (
    <div
      id="document-viewer"
      className="mt-2 h-[calc(100vh-7rem)] overflow-auto"
      onClick={onClick}
    >
      <div
        className="relative mx-auto"
        style={{
          width: `${zoom * 100}%`,
          minWidth: "fit-content",
        }}
      >
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
          }}
        >
          <img
            src={ikmdTemplate}
            alt="IKMD Template"
            className="block h-auto w-auto object-contain"
          />

          {inputListConfig.map((inputConfig) => (
            <InputDocumentText
              {...inputConfig}
              zoom={zoom}
              textAlign={inputConfig.textAlign}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkingInstructionTemplate;
