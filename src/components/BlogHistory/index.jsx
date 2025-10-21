import React from "react";
import { Button } from "../ui/button";
import NotFound from "../../assets/notFound.json";
import Lottie from "lottie-react";

const BlogHistory = ({ data, handleDialog, handleDialogDelete }) => {
  return (
    <div className="grid gap-6">
      <h1 className="leading-[1.2]">Hi, here is your history</h1>
      {data.length === 0 ? (
        <div className="mx-auto" style={{ width: 256, height: 256 }}>
          <Lottie animationData={NotFound} loop={true} />
          <div className="text-center text-lg text-muted-foreground">No history found</div>
        </div>
      ) : (
        <div className="md:grid-cols-2 grid gap-4">
          {data.map((item) => (
            <div className="bg-card w-full text-card-foreground gap-6 justify-center rounded-xl border p-6 shadow-sm">
              <h2 className="text-[24px] font-bold mb-4 text-ellipsis overflow-hidden white">
                {item.title}
              </h2>
              <p className="text-sm text-ellipsis line-clamp-3">
                {item.content2}
              </p>
              <div className="flex justify-start gap-2 mt-4">
                <Button onClick={() => handleDialog(item.id)} className="">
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
                    class="lucide lucide-eye w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </Button>
                <Button
                  onClick={() => handleDialogDelete(item.id)}
                  className="bg-destructive"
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
                    class="lucide lucide-trash2 lucide-trash-2 w-4 h-4 stroke-amber-50"
                    aria-hidden="true"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogHistory;
