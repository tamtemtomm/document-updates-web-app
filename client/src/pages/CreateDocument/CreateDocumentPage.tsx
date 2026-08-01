import { useState, useEffect } from "react";

import WorkingInstructionTemplate from "./WorkingInstructionTemplate";
import colors from "../../config/colors";
import { Save } from "lucide-react";

const documentTypes: string[] = [
  "PFMEA",
  "PCC",
  "Work Instruction",
  "Checksheets",
];

const CreateDocumentPage = () => {
  const [documentType, setDocumentType] = useState(documentTypes[2]);
  const [zoom, setZoom] = useState(1.2);

  const zoomFn = (mode: "in" | "out" | "reset") => {
    setZoom((prev) => {
      if (mode === "in") return Math.min(prev + 0.1, 2);
      if (mode === "out") return Math.max(prev - 0.1, 0.5);

      return 1;
    });
  };

  useEffect(() => {
    const container = document.getElementById("document-viewer");
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        // Prevent browser Ctrl + scroll zoom
        e.preventDefault();

        if (e.deltaY < 0) {
          zoomFn("in");
        } else {
          zoomFn("out");
        }

        return;
      }

      if (e.shiftKey) {
        e.preventDefault();
        container.scrollLeft += e.deltaY;
      }
    };

    container.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.ctrlKey) {
      e.preventDefault();
      zoomFn("in");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between pr-[1rem]">
        {/* Title */}
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold" style={{ color: colors.primary }}>
            Create Document
          </h1>

          <p style={{ color: "black" }}>Create a new document here.</p>
        </div>

        {/* Toolbar */}
        <div className="h-full flex items-center gap-3">
          {/* Document Type */}
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn w-[10rem] justify-start"
            >
              {documentType}
            </div>

            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-10 w-[10rem] p-2 shadow"
            >
              {documentTypes.map((type) => (
                <li key={type}>
                  <button onClick={() => setDocumentType(type)}>{type}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center rounded-lg border border-gray-300 bg-white shadow-sm p-1">
            <button
              className="btn btn-sm rounded-r-none border-0"
              onClick={() => zoomFn("out")}
            >
              −
            </button>

            <button
              className="btn btn-sm w-[100px] rounded-none border-x border-gray-300"
              onClick={() => zoomFn("reset")}
            >
              {Math.round(zoom * 100)}%
            </button>

            <button
              className="btn btn-sm rounded-l-none border-0"
              onClick={() => zoomFn("in")}
            >
              +
            </button>
          </div>

          {/* Save Button */}
          <button
            className="btn btn-sm gap-2 border border-gray-300 bg-white text-black shadow-sm hover:bg-gray-100 py-5 rounded-md"
            onClick={() => {
              console.log("Saving document...");
            }}
          >
            <Save size={18} />
            Save
          </button>
        </div>
      </div>

      <WorkingInstructionTemplate zoom={zoom} onClick={handleClick} />
    </div>
  );
};

export default CreateDocumentPage;
