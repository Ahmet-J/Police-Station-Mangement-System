import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { creatingstationfn, resetstationState } from "@/Redux/slice/Dashboard back/Station folder/Newstation";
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

interface CreateStationPopupProps {
  open: boolean;
  onClose: () => void;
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

const CreateStationPopup = ({ open, onClose, onSuccess }: CreateStationPopupProps) => {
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

  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});

  const dispatch = useDispatch<AppDispatch>();
  const createstationState = useSelector((state: RootState) => (state as any).newstation);
  const toastId = "newStation";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      isActive: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.location) {
      toast.error("Please fill in all required fields");
      return;
    }

    const data = {
      name: formData.name,
      location: formData.location,
      address: formData.address || undefined,
      phone: formData.phone || undefined,
      email: formData.email || undefined,
      chief_officer_id: formData.chief_officer_id ? Number(formData.chief_officer_id) : undefined,
      department_id: formData.department_id ? Number(formData.department_id) : undefined,
      isActive: formData.isActive === "true",
    };

    dispatch(creatingstationfn(data));
  };

  const handleClose = () => {
    if (!createstationState?.isLoading) {
      setFormData({
        name: "",
        location: "",
        address: "",
        phone: "",
        email: "",
        chief_officer_id: "",
        department_id: "",
        isActive: "true",
      });
      setValidationErrors({});
      onClose();
      dispatch(resetstationState());
    }
  };

  useEffect(() => {
    if (createstationState?.isLoading) {
      toast.loading("Creating station...", { id: toastId });
    }
    if (createstationState?.isSuccess) {
      toast.success("Station created successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (createstationState?.isError) {
      const errorMessage = createstationState.message || "Error creating station";
      
      if (errorMessage.includes("already registered") || errorMessage.includes("already exists")) {
        toast.error("This station name or location is already registered!", { id: toastId });
        setValidationErrors({
          name: "A station with this name or location already exists",
          location: "Please use a different name or location"
        });
      } else {
        toast.error(errorMessage, { id: toastId });
      }
    }
  }, [createstationState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-teal-600 to-cyan-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Building2 className="w-6 h-6" />
            Create New Station
          </DialogTitle>
          <DialogDescription className="text-teal-100">
            Add a new police station to the system
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
            disabled={createstationState?.isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Station Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Building2 className="w-4 h-4 text-teal-600" />
                Station Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Central Police Station"
                className={`border-gray-200 focus:border-teal-400 focus:ring-teal-400 ${
                  validationErrors.name ? "border-red-500" : ""
                }`}
                required
                disabled={createstationState?.isLoading}
              />
              {validationErrors.name && (
                <p className="text-xs text-red-500 mt-1">{validationErrors.name}</p>
              )}
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-teal-600" />
                Location <span className="text-red-500">*</span>
              </Label>
              <Input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Hargeisa"
                className={`border-gray-200 focus:border-teal-400 focus:ring-teal-400 ${
                  validationErrors.location ? "border-red-500" : ""
                }`}
                required
                disabled={createstationState?.isLoading}
              />
              {validationErrors.location && (
                <p className="text-xs text-red-500 mt-1">{validationErrors.location}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Phone className="w-4 h-4 text-teal-600" />
                Phone
              </Label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g., +252 61 234 5678"
                className="border-gray-200 focus:border-teal-400 focus:ring-teal-400"
                disabled={createstationState?.isLoading}
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Mail className="w-4 h-4 text-teal-600" />
                Email
              </Label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="station@police.gov"
                className="border-gray-200 focus:border-teal-400 focus:ring-teal-400"
                disabled={createstationState?.isLoading}
              />
            </div>

            {/* Chief Officer ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-teal-600" />
                Chief Officer ID
              </Label>
              <Input
                name="chief_officer_id"
                type="number"
                value={formData.chief_officer_id}
                onChange={handleChange}
                placeholder="Enter officer ID"
                className="border-gray-200 focus:border-teal-400 focus:ring-teal-400"
                disabled={createstationState?.isLoading}
              />
            </div>

            {/* Department ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-teal-600" />
                Department ID
              </Label>
              <Input
                name="department_id"
                type="number"
                value={formData.department_id}
                onChange={handleChange}
                placeholder="Enter department ID"
                className="border-gray-200 focus:border-teal-400 focus:ring-teal-400"
                disabled={createstationState?.isLoading}
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-teal-600" />
                Status
              </Label>
              <Select
                value={formData.isActive}
                onValueChange={handleSelectChange}
                disabled={createstationState?.isLoading}
              >
                <SelectTrigger className="border-gray-200 focus:border-teal-400 focus:ring-teal-400">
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
              <MapPin className="w-4 h-4 text-teal-600" />
              Full Address
            </Label>
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter complete address"
              className="border-gray-200 focus:border-teal-400 focus:ring-teal-400"
              disabled={createstationState?.isLoading}
            />
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg">
            <p className="text-sm text-teal-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={createstationState?.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createstationState?.isLoading}
              className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white gap-2 min-w-[120px]"
            >
              {createstationState?.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Station
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateStationPopup;