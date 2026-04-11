import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { updatestationFn, resetstation } from "@/Redux/slice/Dashboard back/Station folder/Updatestation";
import { getonestationfn } from "@/Redux/slice/Dashboard back/Station folder/Getonestation";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Save,
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  Hash,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

interface Station {
  id: number;
  name: string;
  location: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  chief_officer_id?: number | null;
  department_id?: number | null;
  isActive: boolean;
}

interface UpdateStationPopupProps {
  open: boolean;
  onClose: () => void;
  stationId: number | null;
  onSuccess: () => void;
}

interface StationFormData {
  name: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  chief_officer_id: string;
  department_id: string;
  isActive: string;
}

const UpdateStationPopup = ({ open, onClose, stationId, onSuccess }: UpdateStationPopupProps) => {
  const [formData, setFormData] = useState<StationFormData>({
    name: "",
    location: "",
    address: "",
    phone: "",
    email: "",
    chief_officer_id: "",
    department_id: "",
    isActive: "true",
  });

  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const getonestationState = useSelector((state: RootState) => (state as any).getonestation);
  const updatestationState = useSelector((state: RootState) => (state as any).updatestation);
  const toastId = "updateStation";

  // Fetch station data when popup opens
  useEffect(() => {
    if (open && stationId) {
      dispatch(getonestationfn(stationId.toString()));
    }
  }, [open, stationId, dispatch]);

  // Populate form when data is loaded
  useEffect(() => {
    if (getonestationState?.data && getonestationState?.isSuccess) {
      const station = getonestationState.data as Station;
      setFormData({
        name: station.name || "",
        location: station.location || "",
        address: station.address || "",
        phone: station.phone || "",
        email: station.email || "",
        chief_officer_id: station.chief_officer_id?.toString() || "",
        department_id: station.department_id?.toString() || "",
        isActive: station.isActive ? "true" : "false",
      });
      setLoading(false);
    }
  }, [getonestationState?.data, getonestationState?.isSuccess]);

  // Handle loading state
  useEffect(() => {
    if (getonestationState?.isLoading) {
      setLoading(true);
    }
  }, [getonestationState?.isLoading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      isActive: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!stationId) return;

    const data = {
      id: stationId,
      name: formData.name,
      location: formData.location,
      address: formData.address || "No address",
      phone: formData.phone || undefined,
      email: formData.email || undefined,
      chief_officer_id: formData.chief_officer_id ? Number(formData.chief_officer_id) : undefined,
      department_id: Number(formData.department_id),
      isActive: formData.isActive === "true",
    };

    dispatch(updatestationFn(data));
  };

  const handleClose = () => {
    if (!updatestationState?.isLoading) {
      onClose();
      dispatch(resetstation());
    }
  };

  useEffect(() => {
    if (updatestationState?.isLoading) {
      toast.loading("Updating station...", { id: toastId });
    }
    if (updatestationState?.isSuccess) {
      toast.success("Station updated successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (updatestationState?.isError) {
      toast.error(updatestationState.message || "Error updating station", { id: toastId });
    }
  }, [updatestationState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Building2 className="w-6 h-6" />
            Update Station
          </DialogTitle>
          <DialogDescription className="text-blue-100">
            Edit station information
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
            disabled={updatestationState?.isLoading || loading}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <span className="ml-2 text-gray-600">Loading station data...</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            {/* ID Display */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Hash className="w-4 h-4 text-gray-400" />
                Station ID
              </p>
              <p className="text-lg font-semibold">#{stationId}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Station Name */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  Station Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                  required
                  disabled={updatestationState?.isLoading}
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Location <span className="text-red-500">*</span>
                </Label>
                <Input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                  required
                  disabled={updatestationState?.isLoading}
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <Phone className="w-4 h-4 text-blue-600" />
                  Phone
                </Label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g., +252 61 234 5678"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                  disabled={updatestationState?.isLoading}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <Mail className="w-4 h-4 text-blue-600" />
                  Email
                </Label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="station@police.gov"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                  disabled={updatestationState?.isLoading}
                />
              </div>

              {/* Chief Officer ID */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <User className="w-4 h-4 text-blue-600" />
                  Chief Officer ID
                </Label>
                <Input
                  name="chief_officer_id"
                  type="number"
                  value={formData.chief_officer_id}
                  onChange={handleChange}
                  placeholder="Enter officer ID"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                  disabled={updatestationState?.isLoading}
                />
              </div>

              {/* Department ID */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <Hash className="w-4 h-4 text-blue-600" />
                  Department ID <span className="text-red-500">*</span>
                </Label>
                <Input
                  name="department_id"
                  type="number"
                  value={formData.department_id}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                  required
                  disabled={updatestationState?.isLoading}
                />
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-sm font-medium">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  Status
                </Label>
                <Select
                  value={formData.isActive}
                  onValueChange={handleSelectChange}
                  disabled={updatestationState?.isLoading}
                >
                  <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Active</SelectItem>
                    <SelectItem value="false">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-blue-600" />
                Address <span className="text-red-500">*</span>
              </Label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
                disabled={updatestationState?.isLoading}
              />
            </div>

            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={updatestationState?.isLoading}
                className="border-gray-300 hover:bg-gray-50"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={updatestationState?.isLoading}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2 min-w-[120px]"
              >
                {updatestationState?.isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    Update Station
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default UpdateStationPopup;