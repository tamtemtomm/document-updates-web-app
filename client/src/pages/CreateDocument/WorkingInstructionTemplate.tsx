    import InputDocumentText from "../../components/Navbar/DocumentPage/InputDocumentText";
    import ikmdTemplate from "../../assets/FileTemplates/IKMD Template.jpg";

    import type { WorkingInstructionDataProps } from "../../types/workingInstruction";
    import type { InputListProps } from "../../types/inputDocument";

    type WorkingInstructionTemplateProps = {
      zoom: number;
      onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
      data: WorkingInstructionDataProps;
      onChange: (field: keyof WorkingInstructionDataProps, value: string) => void;
    };

    const WorkingInstructionTemplate = ({
      zoom,
      onClick,
      data,
      onChange,
    }: WorkingInstructionTemplateProps) => {
      const inputListConfig: InputListProps[] = [
        {
          key: "documentTitle",
          left: 1.9,
          top: 7,
          width: 29.7,
          height: 7.2,
          textSize: 15,
          value: data.documentTitle,
          onChange: (value) => onChange("documentTitle", value),
          bold: true,
        },
        {
          key: "documentNo",
          left: 8,
          top: 14.1,
          width: 10.6,
          height: 2,
          textSize: 7,
          value: data.documentNo,
          onChange: (value) => onChange("documentNo", value),
        },
        {
          key: "rev",
          left: 8,
          top: 15.8,
          width: 10.6,
          height: 2.4,
          textSize: 7,
          value: data.rev,
          onChange: (value) => onChange("rev", value),
        },
        {
          key: "issueDate",
          left: 8,
          top: 18.1,
          width: 10.6,
          height: 2.4,
          textSize: 7,
          value: data.issueDate,
          onChange: (value) => onChange("issueDate", value),
        },
        {
          key: "effDate",
          left: 8,
          top: 20.3,
          width: 10.6,
          height: 2.2,
          textSize: 7,
          value: data.effDate,
          onChange: (value) => onChange("effDate", value),
        },
        {
          key: "modelDepartment",
          left: 18.5,
          top: 15.8,
          width: 13.1,
          height: 2.5,
          textSize: 9,
          value: data.modelDepartment,
          onChange: (value) => onChange("modelDepartment", value),
        },

        {
          key: "modelProduct",
          left: 18.5,
          top: 18.1,
          width: 13.1,
          height: 4.4,
          textSize: 7,
          value: data.modelProduct,
          onChange: (value) => onChange("modelProduct", value),
        },

        {
          key: "partAssy",
          left: 39.1,
          top: 14.1,
          width: 9.15,
          height: 1.85,
          textSize: 7,
          value: data.partAssy,
          onChange: (value) => onChange("partAssy", value),
        },

        {
          key: "partNo",
          left: 39.1,
          top: 15.8,
          width: 9.15,
          height: 2.4,
          textSize: 7,
          value: data.partNo,
          onChange: (value) => onChange("partNo", value),
        },

        {
          key: "supplier",
          left: 39.1,
          top: 18.1,
          width: 9.15,
          height: 2.4,
          textSize: 7,
          value: data.supplier,
          onChange: (value) => onChange("supplier", value),
        },

        {
          key: "supplierPNo",
          left: 39.1,
          top: 20.3,
          width: 9.15,
          height: 2.2,
          textSize: 7,
          value: data.supplierPNo,
          onChange: (value) => onChange("supplierPNo", value),
        },

        {
          key: "department",
          left: 77.5,
          top: 4.6,
          width: 20.7,
          height: 2.4,
          textSize: 6,
          value: data.department,
          onChange: (value) => onChange("department", value),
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
                  key={inputConfig.key}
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
