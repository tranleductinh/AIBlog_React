import { useState } from "react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Key } from "lucide-react";

const BlogTopicGenerator = ({loading, setValueInput, handleCreate}) => {
  const [value, setValue] = useState("")
  const handleValue = (v) => {
    setValue(v)
    setValueInput(v)
  }
  const handleClick = (value) => {
    handleCreate(value)
  }
  return (
    <div className="grid gap-6 mb-[24px]">
      <h1 className="text-[32px] font-bold leading-[1.2]">Blog Editor</h1>
      <div className="bg-card flex flex-col gap-6 rounded-xl border py-6 shadow-sm text-card-foreground">
        <div className="px-6 grid">
          <div className="text-2xl font-bold mb-6">Chủ đề Blog</div>
          <div className="w-full flex gap-2">
            <input
              onChange={(e) => handleValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleClick(value)}

              type="text"
              className="bg-input/30 w-full text-base md:text-sm md:placeholder:text-sm py-2 px-4 border-border border rounded-[8px] h-9 placeholder:text-muted-foreground focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:border-ring focus:outline-none"
              placeholder="Nhập chủ đề blog của bạn (ví dụ: Lợi ích của thiền định)"
            />

            {loading ? (
              <Button
              onClick={() => handleClick(value)}
              className="text-primary-foreground leading-[1.42857] text-sm font-medium py-2 px-4 rounded-[8px] whitespace-nowrap"
            >
              Tạo Nội Dung
            </Button>
            ) : (
              <Button
              disabled
              className="text-primary-foreground leading-[1.42857] text-sm font-medium py-2 px-4 rounded-[8px] whitespace-nowrap"
            >
              <Spinner />
              Tạo Nội Dung
            </Button>
            )}
          </div>
          <label htmlFor="" className="mt-4 text-muted-foreground text-sm">
            AI sẽ tạo ra nội dung blog dựa trên chủ đề bạn nhập
          </label>
        </div>
      </div>
    </div>
  );
};

export default BlogTopicGenerator;
