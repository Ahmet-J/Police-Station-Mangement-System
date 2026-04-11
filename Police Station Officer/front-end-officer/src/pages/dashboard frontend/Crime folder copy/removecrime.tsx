import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle, Loader2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { removingcrimefn, resetupdatecrimeState } from "@/Redux/slice/dashboard backend/Crime folder/removecrime";

interface RemovecrimeProps {
  crimeId: number | null;
  crimeName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const Removecrime = ({
  crimeId,
  crimeName,
  open,
  onOpenChange,
  onSuccess,
}: RemovecrimeProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  
  const removingcrimeState = useSelector((state: RootState) => state.removecrime);
  const dispatch = useDispatch<AppDispatch>();
  const toastId = "removeCrime";

  const handleDelete = () => {
    if (!crimeId) return;
    
    setIsDeleting(true);
    dispatch(removingcrimefn(crimeId));
  };

  useEffect(() => {
    if (removingcrimeState.isLoading) {
      toast.loading("Deleting crime record...", { id: toastId });
    }
    
    if (removingcrimeState.isSuccess) {
      toast.success("Crime record deleted successfully", { id: toastId });
      setIsDeleting(false);
      onOpenChange(false);
      
      if (onSuccess) {
        onSuccess();
      }
      
      dispatch(resetupdatecrimeState());
    }
    
    if (removingcrimeState.isError) {
      toast.error(removingcrimeState.message || "Error deleting crime record", { id: toastId });
      setIsDeleting(false);
      dispatch(resetupdatecrimeState());
    }
  }, [removingcrimeState, dispatch, onOpenChange, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md dark:bg-gray-800">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <Trash2 size={20} />
            Delete Crime Record
          </DialogTitle>
          <DialogDescription className="dark:text-gray-400">
            Are you sure you want to delete this crime record? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800 my-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-red-700 dark:text-red-300">
              <p className="font-medium mb-1">You are about to delete:</p>
              <p className="font-mono bg-white dark:bg-gray-700 p-2 rounded border border-red-200 dark:border-red-800">
                {crimeName ? (
                  <>Crime ID: {crimeId} - {crimeName}</>
                ) : (
                  <>Crime ID: {crimeId}</>
                )}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-2 sm:justify-end dark:border-gray-700">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting || removingcrimeState.isLoading}
            className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting || removingcrimeState.isLoading || !crimeId}
            className="gap-2"
          >
            {(isDeleting || removingcrimeState.isLoading) ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={16} />
                Delete Permanently
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default Removecrime;