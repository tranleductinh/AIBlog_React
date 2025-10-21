import React from "react";
import { Button } from "../ui/button";
import remarkGfm from "remark-gfm";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";

const BlogPreviewExport = ({ result, title }) => {
  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    toast.success("Sao Chép Thành Công");
  };

  const handleDownload = () => {
    const blob = new Blob([result], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = title.replaceAll(" ", "-");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Download successfully");
  };

  return (
    <div className="grid gap-6">
      <div className="w-full text-card-foreground gap-6 justify-between rounded-xl bg-card border shadow-sm p-6">
        <div className="pb-6 mb-8 flex gap-2 md:gap-0 md:flex-row flex-col items-start justify-between border-b">
          <div className="text-2xl font-bold">Xem trước & Xuất</div>
          <div className="flex gap-2 justify-start md:justify-end ">
            <Button
              onClick={() => handleCopy()}
              variant="outline"
              className="px-[10px] h-8"
              // className='bg-background flex gap-[6px] justify-center items-center h-8 border leading-[1.42857] text-sm font-medium px-[10px] rounded-[8px] whitespace-nowrap shadow-xs'
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="w-4 h-4"
              >
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
              </svg>
              Sao chép
            </Button>
            <Button
              onClick={() => handleDownload()}
              className="flex gap-[6px] justify-center items-center h-8 leading-[1.42857] text-primary-foreground text-sm font-medium px-[10px] rounded-[8px] whitespace-nowrap"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="w-4 h-4"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" x2="12" y1="15" y2="3"></line>
              </svg>
              Tải xuống
            </Button>
          </div>
        </div>
        <div className="min-h-28 grid gap-8">
          {result.length === 0 ? (
            <p className="text-muted-foreground text-center">
              Chưa có nội dung nào để hiển thị.
            </p>
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {result}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogPreviewExport;
