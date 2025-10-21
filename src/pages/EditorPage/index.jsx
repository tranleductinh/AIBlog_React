import React, { useEffect, useState } from "react";
import BlogPreviewExport from "@/components/BlogPreviewExport";
import BlogTopicGenerator from "@/components/BlogTopicGenerator";
import { GoogleGenerativeAI } from "@google/generative-ai";
import useCheckIP from "../../hooks/useCheckIP";
import toast from "react-hot-toast";

const EditorPage = () => {
  const [valueInput, setValueInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState("");
  const [data, setData] = useState(
    JSON.parse(localStorage.getItem("data_blog"))
      ? JSON.parse(localStorage.getItem("data_blog"))
      : []
  );

  const handleCreate = async (value) => {
    setLoading(false);
    const ip = await useCheckIP();
    if (data.filter((item) => item.ip === ip).length > 5) {
      toast.error("Quá 5 lần");
      setLoading(true);
      return;
    }
    console.log("ip", ip);
    const promt = `Hãy viết một bài blog chi tiết về chủ đề: "${valueInput}"
                    Định dạng bằng Markdown thuần túy (không bọc trong \`\`\`markdown hoặc bất kỳ code block nào).
                    Yêu cầu cụ thể:
                    Bắt đầu bằng tiêu đề cấp 1 (#), nội dung hấp dẫn như một tiêu đề blog thực sự, in đậm.
                    - Có ít nhất 4 tiêu đề phụ, in đậm, dùng ## và đánh số thứ tự (ví dụ: “## 1. Giới thiệu”, “## 2. Nguyên nhân...”).
                    - Mỗi phần viết tự nhiên, mạch lạc, có thể thêm ví dụ, dẫn chứng, hoặc trải nghiệm cá nhân.
                    - Khi phù hợp, sử dụng danh sách liệt kê (- hoặc 1.) để trình bày thông tin gọn gàng.
                    - Có một phần kết luận, nêu cảm nghĩ hoặc lời khuyên cuối bài.
                    - Được phép dùng in đậm, in nghiêng và liên kết Markdown để tăng tính hấp dẫn.
                    - Giọng văn nên thân thiện, gần gũi như người viết blog cá nhân, không mang tính học thuật khô khan.
                    - Tuyệt đối không chèn HTML, không bọc nội dung trong dấu \`\`\`, và không có bảng.
                    Mục tiêu: Tạo ra một bài blog hoàn chỉnh, giống như được đăng trên một trang blog cá nhân hoặc chuyên trang chia sẻ kiến thức.`;
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(promt);
    setLoading(true);
    setValueInput(value);
    console.log("loading", loading);
    console.log("result", result.response.candidates[0].content.parts[0].text);
    setResult(result.response.candidates[0].content.parts[0].text);
    const content = result.response.candidates[0].content.parts[0].text;
    const newData = {
      id: Date.now(),
      title: valueInput,
      content1: content,
      content2: content.replace(/[#*]+/g, ""),
      ip: ip,
    };
    setData([...data, newData]);
  };

  useEffect(() => {
    localStorage.setItem("data_blog", JSON.stringify(data));
  }, [data]);
  return (
    <div>
      <BlogTopicGenerator
        loading={loading}
        setValueInput={setValueInput}
        valueInput={valueInput}
        handleCreate={handleCreate}
      />
      <BlogPreviewExport result={result} title={valueInput} />
    </div>
  );
};

export default EditorPage;
