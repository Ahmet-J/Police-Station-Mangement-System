import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { creatingdepartmentfn, resetdepartmentState } from "@/Redux/slice/Dashboard back/Department parts/NewDepartment";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Building2,
  MapPin,
  Save,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

interface CreateDepartmentPopupProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface DepartmentFormData {
  name: string;
  location: string;
}

const CreateDepartmentPopup = ({ open, onClose, onSuccess }: CreateDepartmentPopupProps) => {
  const [formData, setFormData] = useState<DepartmentFormData>({
    name: "",
    location: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const newepartmentState = useSelector((state: RootState) => state.newdepartment);
  const toastId = "newDepartment";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.name) {
      toast.error("Department name is required");
      return;
    }

    dispatch(creatingdepartmentfn(formData));
  };

  const handleClose = () => {
    if (!newepartmentState.isLoading) {
      setFormData({ name: "", location: "" });
      onClose();
      dispatch(resetdepartmentState());
    }
  };

  useEffect(() => {
    if (newepartmentState.isLoading) {
      toast.loading("Creating department...", { id: toastId });
    }
    if (newepartmentState.isSuccess) {
      toast.success("Department created successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (newepartmentState.isError) {
      toast.error(newepartmentState.message, { id: toastId });
      dispatch(resetdepartmentState());
    }
  }, [newepartmentState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-emerald-600 to-teal-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Building2 className="w-6 h-6" />
            Create New Department
          </DialogTitle>
          <DialogDescription className="text-emerald-100">
            Add a new department to the system
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
            disabled={newepartmentState.isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-4">
            {/* Department Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-1 text-sm font-medium">
                <Building2 className="w-4 h-4 text-emerald-600" />
                Department Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter department name"
                className="border-gray-200 focus:border-emerald-400 focus:ring-emerald-400"
                required
                disabled={newepartmentState.isLoading}
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-emerald-600" />
                Location
              </Label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter department location (optional)"
                className="border-gray-200 focus:border-emerald-400 focus:ring-emerald-400"
                disabled={newepartmentState.isLoading}
              />
              <p className="text-xs text-gray-500">
                Optional: Add the physical location or address
              </p>
            </div>
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg">
            <p className="text-sm text-emerald-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={newepartmentState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={newepartmentState.isLoading}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white gap-2 min-w-[120px]"
            >
              {newepartmentState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Department
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDepartmentPopup;