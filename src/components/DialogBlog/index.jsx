import { Button } from "@/components/ui/button"
import BlogPreviewExport from "../BlogPreviewExport"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function DialogBlog({open, onOpenChange, content, title}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <form>
        <DialogTrigger asChild>
        </DialogTrigger>
        <DialogContent className="overflow-auto lg:max-w-3xl max-h-[80vh] p-0" showCloseButton = {false}>
            <BlogPreviewExport result={content} title={title}/>
        </DialogContent>
      </form>
    </Dialog>
  )
}


export default DialogBlog
