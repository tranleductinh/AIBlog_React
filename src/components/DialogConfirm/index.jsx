import { Button } from "@/components/ui/button"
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
import Lottie from "lottie-react";
import Trash from "../../assets/trash.json";


export function DialogConfirm({open, onOpenChange, handleDelete, isIdDelete}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} >
      <form>
        <DialogTrigger asChild>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <div className="flex flex-col gap-2 text-center">
            <div className="mx-auto" style={{ width: 200, height: 200 }}>
              <Lottie animationData={Trash} loop={true} />
            </div>
            <h2 className="">Confirm Delete</h2>
            <p className="text-sm text-muted-foreground text-center">Are you sure you want to delete this item? This action cannot be undone.</p>
          </div>
          <DialogFooter className="md:flex-col-reverse flex-row justify-between mt-8 grid grid-cols-2 gap-2">
              <DialogClose asChild>
                <Button className="w-full" variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button className="w-full" onClick={() => handleDelete(isIdDelete)}>Delete</Button>
              </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}



export default DialogConfirm


