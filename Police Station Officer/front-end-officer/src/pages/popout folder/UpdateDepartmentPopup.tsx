import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { updatedepartmenttFn, resetUpdatedepartment } from "@/Redux/slice/Dashboard back/Department parts/update";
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
  Hash,
} from "lucide-react";
import toast from "react-hot-toast";

interface DepartmentData {
  id: number;
  name: string;
  location: string;
}

interface UpdateDepartmentPopupProps {
  open: boolean;
  onClose: () => void;
  department: DepartmentData | null;
  onSuccess: () => void;
}

const UpdateDepartmentPopup = ({ open, onClose, department, onSuccess }: UpdateDepartmentPopupProps) => {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const updateDepartmentState = useSelector((state: RootState) => state.updatedepartment);
  const toastId = "updateDepartment";

  useEffect(() => {
    if (department) {
      setFormData({
        name: department.name || "",
        location: department.location || "",
      });
    }
  }, [department]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!department) return;
    
    const data = {
      id: department.id.toString(),
      name: formData.name,
      location: formData.location,
    };
    
    dispatch(updatedepartmenttFn(data));
  };

  const handleClose = () => {
    if (!updateDepartmentState.isLoading) {
      onClose();
      dispatch(resetUpdatedepartment());
    }
  };

  useEffect(() => {
    if (updateDepartmentState.isLoading) {
      toast.loading("Updating department...", { id: toastId });
    }
    if (updateDepartmentState.isSuccess) {
      toast.success("Department updated successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (updateDepartmentState.isError) {
      toast.error(updateDepartmentState.message, { id: toastId });
      dispatch(resetUpdatedepartment());
    }
  }, [updateDepartmentState, onSuccess]);

  if (!department) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Building2 className="w-6 h-6" />
            Update Department
          </DialogTitle>
          <DialogDescription className="text-blue-100">
            Edit department information
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
            disabled={updateDepartmentState.isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* Department ID Display */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <Hash className="w-4 h-4 text-gray-400" />
              Department ID
            </p>
            <p className="text-lg font-semibold">#{department.id}</p>
          </div>

          <div className="space-y-4">
            {/* Department Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-1 text-sm font-medium">
                <Building2 className="w-4 h-4 text-blue-600" />
                Department Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter department name"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
                disabled={updateDepartmentState.isLoading}
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-blue-600" />
                Location
              </Label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter department location"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updateDepartmentState.isLoading}
              />
            </div>
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
            <p className="text-sm text-blue-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={updateDepartmentState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={updateDepartmentState.isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2 min-w-[120px]"
            >
              {updateDepartmentState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Changes
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateDepartmentPopup;