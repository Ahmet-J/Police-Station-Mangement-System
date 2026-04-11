import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { updateofficerFn, resetUpdateofficer } from "@/Redux/slice/Dashboard back/Officer folder/updateofficer";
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
  User,
  Mail,
  Phone,
  Badge as BadgeIcon,
  MapPin,
  Key,
  Shield,
  Save,
  Loader2,
  X,
  AlertCircle,
  Building2,
} from "lucide-react";
import toast from "react-hot-toast";

interface Officer {
  id?: number;
  full_name?: string;
  email?: string;
  password?: string;
  address?: string;
  rank?: string;
  station_id?: string;
  badgeNumber?: string;
  department_id?: number;
  phone?: string;
  isActive?: any;
}

interface UpdateOfficerPopupProps {
  open: boolean;
  onClose: () => void;
  officerData: Officer | null;
  onSuccess: () => void;
}

interface OfficerFormData {
  full_name: string;
  email: string;
  password: string;
  address: string;
  rank: string;
  station_id: string;
  badgeNumber: string;
  department_id: string;
  phone: string;
  isActive: string;
}

const UpdateOfficerPopup = ({ open, onClose, officerData, onSuccess }: UpdateOfficerPopupProps) => {
  const [formData, setFormData] = useState<OfficerFormData>({
    full_name: "",
    email: "",
    password: "",
    address: "",
    rank: "",
    station_id: "",
    badgeNumber: "",
    department_id: "",
    phone: "",
    isActive: "true",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const updateofficerState = useSelector((state: RootState) => state.updateofficer);
  const toastId = "updateOfficer";

  useEffect(() => {
    if (officerData) {
      const getIsActiveValue = (isActive: any): string => {
        if (isActive === true || isActive === "true" || isActive === 1 || isActive === "1" ||
            String(isActive).toLowerCase() === "true") {
          return "true";
        }
        return "false";
      };

      setFormData({
        full_name: officerData.full_name || "",
        email: officerData.email || "",
        password: "",
        address: officerData.address || "",
        rank: officerData.rank || "",
        station_id: officerData.station_id || "",
        badgeNumber: officerData.badgeNumber || "",
        department_id: officerData.department_id?.toString() || "",
        phone: officerData.phone || "",
        isActive: getIsActiveValue(officerData.isActive),
      });
    }
  }, [officerData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!officerData?.id) return;

    const data = {
      id: officerData.id.toString(),
      full_name: formData.full_name,
      email: formData.email,
      password: formData.password || undefined,
      address: formData.address || undefined,
      rank: formData.rank || undefined,
      station_id: formData.station_id || undefined,
      badgeNumber: formData.badgeNumber,
      department_id: formData.department_id ? Number(formData.department_id) : undefined,
      phone: formData.phone || undefined,
      isActive: formData.isActive === "true",
    };

    dispatch(updateofficerFn(data));
  };

  const handleClose = () => {
    if (!updateofficerState.isLoading) {
      onClose();
      dispatch(resetUpdateofficer());
    }
  };

  useEffect(() => {
    if (updateofficerState.isLoading) {
      toast.loading("Updating officer...", { id: toastId });
    }
    if (updateofficerState.isSuccess) {
      toast.success("Officer updated successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (updateofficerState.isError) {
      toast.error(updateofficerState.message || "Error updating officer", { id: toastId });
    }
  }, [updateofficerState, onSuccess]);

  if (!officerData) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <User className="w-6 h-6" />
            Update Officer
          </DialogTitle>
          <DialogDescription className="text-blue-100">
            Edit officer information
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* ID Display */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-500">Officer ID</p>
            <p className="text-lg font-semibold">#{officerData.id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-blue-600" />
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Mail className="w-4 h-4 text-blue-600" />
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Password (optional) */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Key className="w-4 h-4 text-blue-600" />
                New Password
              </Label>
              <Input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Leave blank to keep current"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
              <p className="text-xs text-gray-500">Leave empty to keep current password</p>
            </div>

            {/* Badge Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <BadgeIcon className="w-4 h-4 text-blue-600" />
                Badge Number <span className="text-red-500">*</span>
              </Label>
              <Input
                name="badgeNumber"
                value={formData.badgeNumber}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Rank */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Shield className="w-4 h-4 text-blue-600" />
                Rank
              </Label>
              <Select
                value={formData.rank}
                onValueChange={(value) => handleSelectChange("rank", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400">
                  <SelectValue placeholder="Select rank" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="officer">Police Officer</SelectItem>
                  <SelectItem value="sergeant">Sergeant</SelectItem>
                  <SelectItem value="lieutenant">Lieutenant</SelectItem>
                  <SelectItem value="captain">Captain</SelectItem>
                  <SelectItem value="inspector">Inspector</SelectItem>
                  <SelectItem value="chief">Chief</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Department ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Building2 className="w-4 h-4 text-blue-600" />
                Department ID
              </Label>
              <Input
                name="department_id"
                type="number"
                value={formData.department_id}
                onChange={handleChange}
                placeholder="Enter department ID"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Station ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-blue-600" />
                Station ID
              </Label>
              <Input
                name="station_id"
                value={formData.station_id}
                onChange={handleChange}
                placeholder="Enter station ID"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Phone className="w-4 h-4 text-blue-600" />
                Phone Number
              </Label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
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
                onValueChange={(value) => handleSelectChange("isActive", value)}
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

            {/* Address */}
            <div className="space-y-2 md:col-span-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-blue-600" />
                Address
              </Label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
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
              disabled={updateofficerState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={updateofficerState.isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2 min-w-[120px]"
            >
              {updateofficerState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Update Officer
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateOfficerPopup;