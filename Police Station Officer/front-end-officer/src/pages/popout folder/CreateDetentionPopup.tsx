import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { creatingdetentionfn, resetdetentionState } from "@/Redux/slice/dashboard backend/Detention Folder/createdetnetion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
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
import { Textarea } from "@/components/ui/textarea";
import {
  Save,
  Hash,
  User,
  Baby,
  Calendar,
  MapPin,
  Home,
  Phone,
  Briefcase,
  AlertCircle,
  UserCircle,
  Clock,
  FileText,
  Stethoscope,
  Scale,
  DoorOpen,
  Loader2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

interface CreateDetentionPopupProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface DetentionFormData {
  detention_number: string;
  full_name: string;
  mothers_name: string;
  age: string;
  gender: string;
  address: string;
  arrested_day: string;
  release_day: string;
  detention_reason: string;
  detention_location: string;
  cell_number: string;
  description: string;
  medical_condition: string;
  lawyer_name: string;
  lawyer_contact: string;
  case_id: string;
}

const CreateDetentionPopup = ({ open, onClose, onSuccess }: CreateDetentionPopupProps) => {
  const [formData, setFormData] = useState<DetentionFormData>({
    detention_number: "",
    full_name: "",
    mothers_name: "",
    age: "",
    gender: "",
    address: "",
    arrested_day: "",
    release_day: "",
    detention_reason: "",
    detention_location: "",
    cell_number: "",
    description: "",
    medical_condition: "",
    lawyer_name: "",
    lawyer_contact: "",
    case_id: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const createdetentionState = useSelector((state: RootState) => state.createdetention);
  const toastId = "newDetention";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.detention_number || !formData.full_name || !formData.mothers_name || 
        !formData.arrested_day || !formData.detention_reason || !formData.detention_location || 
        !formData.description || !formData.age || !formData.case_id) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Prepare data for API
    const data = {
      detention_number: formData.detention_number,
      full_name: formData.full_name,
      mothers_name: formData.mothers_name,
      age: Number(formData.age),
      gender: formData.gender || undefined,
      address: formData.address || undefined,
      arrested_day: new Date(formData.arrested_day).toISOString(),
      release_day: formData.release_day ? new Date(formData.release_day).toISOString() : undefined,
      detention_reason: formData.detention_reason,
      detention_location: formData.detention_location,
      cell_number: formData.cell_number,
      description: formData.description,
      medical_condition: formData.medical_condition || undefined,
      lawyer_name: formData.lawyer_name || undefined,
      lawyer_contact: formData.lawyer_contact || undefined,
      case_id: Number(formData.case_id),
    };

    dispatch(creatingdetentionfn(data));
  };

  const handleClose = () => {
    if (!createdetentionState.isLoading) {
      setFormData({
        detention_number: "",
        full_name: "",
        mothers_name: "",
        age: "",
        gender: "",
        address: "",
        arrested_day: "",
        release_day: "",
        detention_reason: "",
        detention_location: "",
        cell_number: "",
        description: "",
        medical_condition: "",
        lawyer_name: "",
        lawyer_contact: "",
        case_id: "",
      });
      onClose();
      dispatch(resetdetentionState());
    }
  };

  useEffect(() => {
    if (createdetentionState.isLoading) {
      toast.loading("Creating detention record...", { id: toastId });
    }
    if (createdetentionState.isSuccess) {
      toast.success("Detention record created successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (createdetentionState.isError) {
      toast.error(createdetentionState.message || "Error creating detention record", { id: toastId });
    }
  }, [createdetentionState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
        <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-cyan-600  -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <UserCircle className="w-6 h-6" />
            Create New Detention Record
          </DialogTitle>
          <DialogDescription className="text-cyan-100">
            Add a new detention record to the system
          </DialogDescription>
        
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Detention Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-cyan-600" />
                Detention Number <span className="text-red-500">*</span>
              </Label>
              <Input
                name="detention_number"
                value={formData.detention_number}
                onChange={handleChange}
                placeholder="e.g., DET-2024-001"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
              <p className="text-xs text-gray-500">Format: XXX-YYYY-NNN (e.g., DET-2024-001)</p>
            </div>

            {/* Case ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Briefcase className="w-4 h-4 text-cyan-600" />
                Case ID <span className="text-red-500">*</span>
              </Label>
              <Input
                name="case_id"
                type="number"
                value={formData.case_id}
                onChange={handleChange}
                placeholder="Enter case ID"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-cyan-600" />
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Mother's Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Baby className="w-4 h-4 text-cyan-600" />
                Mother's Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="mothers_name"
                value={formData.mothers_name}
                onChange={handleChange}
                placeholder="Enter mother's name"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-cyan-600" />
                Age <span className="text-red-500">*</span>
              </Label>
              <Input
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="0"
                max="150"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <UserCircle className="w-4 h-4 text-cyan-600" />
                Gender
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => handleSelectChange("gender", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Detention Reason */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-cyan-600" />
                Detention Reason <span className="text-red-500">*</span>
              </Label>
              <Input
                name="detention_reason"
                value={formData.detention_reason}
                onChange={handleChange}
                placeholder="Enter reason for detention"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Detention Location */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-cyan-600" />
                Detention Location <span className="text-red-500">*</span>
              </Label>
              <Input
                name="detention_location"
                value={formData.detention_location}
                onChange={handleChange}
                placeholder="Enter detention location"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Cell Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <DoorOpen className="w-4 h-4 text-cyan-600" />
                Cell Number
              </Label>
              <Input
                name="cell_number"
                value={formData.cell_number}
                onChange={handleChange}
                placeholder="e.g., C-12, B-05"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              />
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Home className="w-4 h-4 text-cyan-600" />
                Address
              </Label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              />
            </div>

            {/* Arrested Day */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-cyan-600" />
                Arrested Day <span className="text-red-500">*</span>
              </Label>
              <Input
                name="arrested_day"
                type="datetime-local"
                value={formData.arrested_day}
                onChange={handleChange}
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Release Day */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Clock className="w-4 h-4 text-cyan-600" />
                Release Day
              </Label>
              <Input
                name="release_day"
                type="datetime-local"
                value={formData.release_day}
                onChange={handleChange}
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              />
            </div>

            {/* Medical Condition */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Stethoscope className="w-4 h-4 text-cyan-600" />
                Medical Condition
              </Label>
              <Input
                name="medical_condition"
                value={formData.medical_condition}
                onChange={handleChange}
                placeholder="Enter medical condition"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              />
            </div>

            {/* Lawyer Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Scale className="w-4 h-4 text-cyan-600" />
                Lawyer Name
              </Label>
              <Input
                name="lawyer_name"
                value={formData.lawyer_name}
                onChange={handleChange}
                placeholder="Enter lawyer name"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              />
            </div>

            {/* Lawyer Contact */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Phone className="w-4 h-4 text-cyan-600" />
                Lawyer Contact
              </Label>
              <Input
                name="lawyer_contact"
                value={formData.lawyer_contact}
                onChange={handleChange}
                placeholder="Enter lawyer phone number"
                className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <FileText className="w-4 h-4 text-cyan-600" />
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter detailed description"
              rows={4}
              className="border-gray-200 focus:border-cyan-400 focus:ring-cyan-400"
              required
            />
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
            <p className="text-sm text-cyan-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={createdetentionState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createdetentionState.isLoading}
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white gap-2 min-w-[120px]"
            >
              {createdetentionState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Detention
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDetentionPopup;