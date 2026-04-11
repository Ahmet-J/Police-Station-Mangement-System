import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { updatedetentionFn, resetUpdatedetention } from "@/Redux/slice/Dashboard back/Detention Folder/Updatedetention";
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

interface Detention {
  id: number;
  detention_number: string;
  full_name: string;
  mothers_name: string;
  age: number;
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
  case_id: number;
}

interface UpdateDetentionPopupProps {
  open: boolean;
  onClose: () => void;
  detentionData: Detention | null;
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

const UpdateDetentionPopup = ({ open, onClose, detentionData, onSuccess }: UpdateDetentionPopupProps) => {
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

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (detentionData) {
      setFormData({
        detention_number: detentionData.detention_number || "",
        full_name: detentionData.full_name || "",
        mothers_name: detentionData.mothers_name || "",
        age: detentionData.age?.toString() || "",
        gender: detentionData.gender || "",
        address: detentionData.address || "",
        arrested_day: detentionData.arrested_day?.slice(0, 16) || "",
        release_day: detentionData.release_day?.slice(0, 16) || "",
        detention_reason: detentionData.detention_reason || "",
        detention_location: detentionData.detention_location || "",
        cell_number: detentionData.cell_number || "",
        description: detentionData.description || "",
        medical_condition: detentionData.medical_condition || "",
        lawyer_name: detentionData.lawyer_name || "",
        lawyer_contact: detentionData.lawyer_contact || "",
        case_id: detentionData.case_id?.toString() || "",
      });
    }
  }, [detentionData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!detentionData) return;

    // Simulate API call
    setTimeout(() => {
      toast.success("Detention record updated successfully");
      setIsSubmitting(false);
      onSuccess();
      onClose();
    }, 1500);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  if (!detentionData) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
        <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-blue-600 -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <UserCircle className="w-6 h-6" />
            Update Detention Record
          </DialogTitle>
          <DialogDescription className="text-blue-100">
            Edit detention information
          </DialogDescription>
        
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* ID Display */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-500">Detention ID</p>
            <p className="text-lg font-semibold">#{detentionData.id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Detention Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-blue-600" />
                Detention Number <span className="text-red-500">*</span>
              </Label>
              <Input
                name="detention_number"
                value={formData.detention_number}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Case ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Briefcase className="w-4 h-4 text-blue-600" />
                Case ID <span className="text-red-500">*</span>
              </Label>
              <Input
                name="case_id"
                type="number"
                value={formData.case_id}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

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

            {/* Mother's Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Baby className="w-4 h-4 text-blue-600" />
                Mother's Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="mothers_name"
                value={formData.mothers_name}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-blue-600" />
                Age <span className="text-red-500">*</span>
              </Label>
              <Input
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <UserCircle className="w-4 h-4 text-blue-600" />
                Gender
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => handleSelectChange("gender", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400">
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
                <AlertCircle className="w-4 h-4 text-blue-600" />
                Detention Reason <span className="text-red-500">*</span>
              </Label>
              <Input
                name="detention_reason"
                value={formData.detention_reason}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Detention Location */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-blue-600" />
                Detention Location <span className="text-red-500">*</span>
              </Label>
              <Input
                name="detention_location"
                value={formData.detention_location}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Cell Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <DoorOpen className="w-4 h-4 text-blue-600" />
                Cell Number
              </Label>
              <Input
                name="cell_number"
                value={formData.cell_number}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Home className="w-4 h-4 text-blue-600" />
                Address
              </Label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Arrested Day */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-blue-600" />
                Arrested Day <span className="text-red-500">*</span>
              </Label>
              <Input
                name="arrested_day"
                type="datetime-local"
                value={formData.arrested_day}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
              />
            </div>

            {/* Release Day */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Clock className="w-4 h-4 text-blue-600" />
                Release Day
              </Label>
              <Input
                name="release_day"
                type="datetime-local"
                value={formData.release_day}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Medical Condition */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                Medical Condition
              </Label>
              <Input
                name="medical_condition"
                value={formData.medical_condition}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Lawyer Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Scale className="w-4 h-4 text-blue-600" />
                Lawyer Name
              </Label>
              <Input
                name="lawyer_name"
                value={formData.lawyer_name}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>

            {/* Lawyer Contact */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Phone className="w-4 h-4 text-blue-600" />
                Lawyer Contact
              </Label>
              <Input
                name="lawyer_contact"
                value={formData.lawyer_contact}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <FileText className="w-4 h-4 text-blue-600" />
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              required
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2 min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Update Detention
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateDetentionPopup;