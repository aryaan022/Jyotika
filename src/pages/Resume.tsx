import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Resume = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-background/90 backdrop-blur-xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </button>
        <a
          href="/jyotika cv.pdf"
          download="Jyotika_CV.pdf"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </a>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1">
        <iframe
          src="/jyotika cv.pdf"
          className="w-full h-full min-h-[calc(100vh-65px)]"
          title="Jyotika Resume"
        />
      </div>
    </div>
  );
};

export default Resume;
