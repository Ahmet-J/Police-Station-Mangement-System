import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { creatingofficerfn, resetofficerState } from "@/Redux/slice/Dashboard back/Officer folder/newofficer";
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
} from "lucide-react";
import toast from "react-hot-toast";

interface CreateOfficerPopupProps {
  open: boolean;
  onClose: () => void;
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

const CreateOfficerPopup = ({ open, onClose, onSuccess }: CreateOfficerPopupProps) => {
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

  const [validationErrors, setValidationErrors] = useState({
    password: "",
    email: "",
    badgeNumber: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const newofficerState = useSelector((state: RootState) => state.newofficer);
  const toastId = "newOfficer";

  const validateForm = () => {
    let isValid = true;
    const errors = {
      password: "",
      email: "",
      badgeNumber: "",
    };

    if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.badgeNumber.trim()) {
      errors.badgeNumber = "Badge number is required";
      isValid = false;
    }

    setValidationErrors(errors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'password' || name === 'email' || name === 'badgeNumber') {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.full_name || !formData.email || !formData.password || !formData.badgeNumber) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!validateForm()) {
      return;
    }

    const data = {
      full_name: formData.full_name,
      email: formData.email,
      password: formData.password,
      address: formData.address || undefined,
      rank: formData.rank || undefined,
      station_id: formData.station_id ? Number(formData.station_id) : undefined,
      badgeNumber: formData.badgeNumber,
      department_id: formData.department_id ? Number(formData.department_id) : undefined,
      phone: formData.phone || undefined,
      isActive: formData.isActive === "true",
    };

    dispatch(creatingofficerfn(data));
  };

  const handleClose = () => {
    if (!newofficerState.isLoading) {
      setFormData({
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
      setValidationErrors({ password: "", email: "", badgeNumber: "" });
      onClose();
      dispatch(resetofficerState());
    }
  };

  useEffect(() => {
    if (newofficerState.isLoading) {
      toast.loading("Creating officer...", { id: toastId });
    }
    if (newofficerState.isSuccess) {
      toast.success("Officer created successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (newofficerState.isError) {
      toast.error(newofficerState.message || "Failed to create officer", { id: toastId });
    }
  }, [newofficerState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-purple-600 to-violet-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <User className="w-6 h-6" />
            Create New Officer
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Add a new police officer to the system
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-purple-600" />
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Mail className="w-4 h-4 text-purple-600" />
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className={`border-gray-200 focus:border-purple-400 focus:ring-purple-400 ${
                  validationErrors.email ? "border-red-500" : ""
                }`}
                required
              />
              {validationErrors.email && (
                <p className="text-xs text-red-500">{validationErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Key className="w-4 h-4 text-purple-600" />
                Password <span className="text-red-500">*</span>
              </Label>
              <Input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                minLength={6}
                className={`border-gray-200 focus:border-purple-400 focus:ring-purple-400 ${
                  validationErrors.password ? "border-red-500" : ""
                }`}
                required
              />
              <p className="text-xs text-gray-500">Minimum 6 characters</p>
              {validationErrors.password && (
                <p className="text-xs text-red-500">{validationErrors.password}</p>
              )}
            </div>

            {/* Badge Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <BadgeIcon className="w-4 h-4 text-purple-600" />
                Badge Number <span className="text-red-500">*</span>
              </Label>
              <Input
                name="badgeNumber"
                value={formData.badgeNumber}
                onChange={handleChange}
                placeholder="Enter badge number"
                className={`border-gray-200 focus:border-purple-400 focus:ring-purple-400 ${
                  validationErrors.badgeNumber ? "border-red-500" : ""
                }`}
                required
              />
              {validationErrors.badgeNumber && (
                <p className="text-xs text-red-500">{validationErrors.badgeNumber}</p>
              )}
            </div>

            {/* Rank */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Shield className="w-4 h-4 text-purple-600" />
                Rank
              </Label>
              <Select
                value={formData.rank}
                onValueChange={(value) => handleSelectChange("rank", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-purple-400 focus:ring-purple-400">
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
                <BadgeIcon className="w-4 h-4 text-purple-600" />
                Department ID
              </Label>
              <Input
                name="department_id"
                type="number"
                value={formData.department_id}
                onChange={handleChange}
                placeholder="Enter department ID"
                className="border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              />
            </div>

            {/* Station ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-purple-600" />
                Station ID
              </Label>
              <Input
                name="station_id"
                type="number"
                value={formData.station_id}
                onChange={handleChange}
                placeholder="Enter station ID"
                className="border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Phone className="w-4 h-4 text-purple-600" />
                Phone Number
              </Label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-purple-600" />
                Status
              </Label>
              <Select
                value={formData.isActive}
                onValueChange={(value) => handleSelectChange("isActive", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-purple-400 focus:ring-purple-400">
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
                <MapPin className="w-4 h-4 text-purple-600" />
                Address
              </Label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                className="border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              />
            </div>
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
            <p className="text-sm text-purple-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={newofficerState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={newofficerState.isLoading}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white gap-2 min-w-[120px]"
            >
              {newofficerState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Officer
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateOfficerPopup;