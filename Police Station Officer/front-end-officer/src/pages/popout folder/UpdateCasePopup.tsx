// UpdateCasePopup.tsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { updatecaseFn, resetupdatecase } from "@/Redux/slice/dashboard backend/case folder/Updatecase";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  User,
  Phone,
  MapPin,
  Calendar,
  FileText,
  Tag,
  Eye,
  Save,
  AlertCircle,
  Hash,
  UserCircle,
  Home,
  CalendarClock,
  Loader2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

interface Case {
  id?: number;
  full_name?: string;
  address?: string;
  case_number?: string;
  title?: string;
  description?: string;
  crime_type?: string;
  reporter_type?: string;
  age?: number;
  status?: string;
  eyewitness?: string;
  evidence?: string;
  phone?: string;
  gender?: string;
  location?: string;
  notes?: string;
  opened_at?: string;
  closed_at?: string;
  officer_id?: number;
  department_id?: number;
}

interface UpdateCasePopupProps {
  open: boolean;
  onClose: () => void;
  caseData: Case | null;
  onSuccess: () => void;
}

interface CaseFormData {
  full_name: string;
  address: string;
  case_number: string;
  title: string;
  description: string;
  crime_type: string;
  reporter_type: string;
  age: string;
  status: string;
  eyewitness: string;
  evidence: string;
  phone: string;
  gender: string;
  location: string;
  notes: string;
  opened_at: string;
  closed_at: string;
  officer_id: string;
  department_id: string;
}

const UpdateCasePopup = ({ open, onClose, caseData, onSuccess }: UpdateCasePopupProps) => {
  const [formData, setFormData] = useState<CaseFormData>({
    full_name: "",
    address: "",
    case_number: "",
    title: "",
    description: "",
    crime_type: "",
    reporter_type: "",
    age: "",
    status: "open",
    eyewitness: "",
    evidence: "",
    phone: "",
    gender: "",
    location: "",
    notes: "",
    opened_at: "",
    closed_at: "",
    officer_id: "",
    department_id: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const updatecaseState = useSelector((state: RootState) => state.updatecase);
  const toastId = "updateCase";

  useEffect(() => {
    if (caseData) {
      setFormData({
        full_name: caseData.full_name || "",
        address: caseData.address || "",
        case_number: caseData.case_number || "",
        title: caseData.title || "",
        description: caseData.description || "",
        crime_type: caseData.crime_type || "",
        reporter_type: caseData.reporter_type || "",
        age: caseData.age?.toString() || "",
        status: caseData.status || "open",
        eyewitness: caseData.eyewitness || "",
        evidence: caseData.evidence || "",
        phone: caseData.phone || "",
        gender: caseData.gender || "",
        location: caseData.location || "",
        notes: caseData.notes || "",
        opened_at: caseData.opened_at ? caseData.opened_at.slice(0, 16) : "",
        closed_at: caseData.closed_at ? caseData.closed_at.slice(0, 16) : "",
        officer_id: caseData.officer_id?.toString() || "",
        department_id: caseData.department_id?.toString() || "",
      });
    }
  }, [caseData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!caseData?.id) {
      toast.error("Case data not found");
      return;
    }

    if (!formData.case_number || !formData.title || !formData.full_name || !formData.crime_type) {
      toast.error("Please fill in all required fields");
      return;
    }

    const data = {
      id: caseData.id.toString(),
      full_name: formData.full_name,
      address: formData.address || undefined,
      case_number: formData.case_number,
      title: formData.title,
      description: formData.description || undefined,
      crime_type: formData.crime_type,
      reporter_type: formData.reporter_type || undefined,
      age: formData.age ? Number(formData.age) : undefined,
      status: formData.status,
      eyewitness: formData.eyewitness || undefined,
      evidence: formData.evidence || undefined,
      phone: formData.phone ? Number(formData.phone) : undefined,
      gender: formData.gender || undefined,
      location: formData.location || undefined,
      notes: formData.notes || undefined,
      opened_at: formData.opened_at ? new Date(formData.opened_at).toISOString() : undefined,
      closed_at: formData.closed_at ? new Date(formData.closed_at).toISOString() : undefined,
      officer_id: formData.officer_id ? Number(formData.officer_id) : undefined,
      department_id: formData.department_id ? Number(formData.department_id) : undefined,
    };

    dispatch(updatecaseFn(data));
  };

  const handleClose = () => {
    if (!updatecaseState.isLoading) {
      onClose();
      dispatch(resetupdatecase());
    }
  };

  useEffect(() => {
    if (updatecaseState.isLoading) {
      toast.loading("Updating case...", { id: toastId });
    }
    if (updatecaseState.isSuccess) {
      toast.success("Case updated successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (updatecaseState.isError) {
      toast.error(updatecaseState.message || "Error updating case", { id: toastId });
    }
  }, [updatecaseState, onSuccess]);

  if (!caseData) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Briefcase className="w-6 h-6" />
            Update Case
          </DialogTitle>
          <DialogDescription className="text-blue-100">
            Edit case information
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
            disabled={updatecaseState.isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* ID Display */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-500">Case ID</p>
            <p className="text-lg font-semibold">#{caseData.id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Case Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-blue-600" />
                Case Number <span className="text-red-500">*</span>
              </Label>
              <Input
                name="case_number"
                value={formData.case_number}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Tag className="w-4 h-4 text-blue-600" />
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                required
                disabled={updatecaseState.isLoading}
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
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Crime Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-blue-600" />
                Crime Type <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.crime_type}
                onValueChange={(value) => handleSelectChange("crime_type", value)}
                disabled={updatecaseState.isLoading}
              >
                <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400">
                  <SelectValue placeholder="Select crime type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="theft">Theft</SelectItem>
                  <SelectItem value="assault">Assault</SelectItem>
                  <SelectItem value="fraud">Fraud</SelectItem>
                  <SelectItem value="murder">Murder</SelectItem>
                  <SelectItem value="robbery">Robbery</SelectItem>
                  <SelectItem value="burglary">Burglary</SelectItem>
                  <SelectItem value="drugs">Drugs</SelectItem>
                  <SelectItem value="traffic">Traffic Violation</SelectItem>
                  <SelectItem value="cybercrime">Cybercrime</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-blue-600" />
                Status
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleSelectChange("status", value)}
                disabled={updatecaseState.isLoading}
              >
                <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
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
                disabled={updatecaseState.isLoading}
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

            {/* Age */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-blue-600" />
                Age
              </Label>
              <Input
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="0"
                max="150"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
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
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Reporter Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <UserCircle className="w-4 h-4 text-blue-600" />
                Reporter Type
              </Label>
              <Select
                value={formData.reporter_type}
                onValueChange={(value) => handleSelectChange("reporter_type", value)}
                disabled={updatecaseState.isLoading}
              >
                <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400">
                  <SelectValue placeholder="Select reporter type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="victim">Victim</SelectItem>
                  <SelectItem value="witness">Witness</SelectItem>
                  <SelectItem value="police">Police</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Officer ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <UserCircle className="w-4 h-4 text-blue-600" />
                Officer ID
              </Label>
              <Input
                name="officer_id"
                type="number"
                value={formData.officer_id}
                onChange={handleChange}
                placeholder="Enter officer ID"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Department ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-blue-600" />
                Department ID
              </Label>
              <Input
                name="department_id"
                type="number"
                value={formData.department_id}
                onChange={handleChange}
                placeholder="Enter department ID"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="w-4 h-4 text-blue-600" />
                Location
              </Label>
              <Input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location (city/area)"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Address */}
            <div className="space-y-2 md:col-span-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Home className="w-4 h-4 text-blue-600" />
                Address
              </Label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter full address"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Opened Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <CalendarClock className="w-4 h-4 text-blue-600" />
                Opened Date
              </Label>
              <Input
                name="opened_at"
                type="datetime-local"
                value={formData.opened_at}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Closed Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-blue-600" />
                Closed Date
              </Label>
              <Input
                name="closed_at"
                type="datetime-local"
                value={formData.closed_at}
                onChange={handleChange}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>

            {/* Eyewitness */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Eye className="w-4 h-4 text-blue-600" />
                Eyewitness
              </Label>
              <Input
                name="eyewitness"
                value={formData.eyewitness}
                onChange={handleChange}
                placeholder="Enter eyewitness name"
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                disabled={updatecaseState.isLoading}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <FileText className="w-4 h-4 text-blue-600" />
              Description
            </Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter case description"
              rows={3}
              className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              disabled={updatecaseState.isLoading}
            />
          </div>

          {/* Evidence */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <Eye className="w-4 h-4 text-blue-600" />
              Evidence
            </Label>
            <Textarea
              name="evidence"
              value={formData.evidence}
              onChange={handleChange}
              placeholder="List any evidence"
              rows={2}
              className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              disabled={updatecaseState.isLoading}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <FileText className="w-4 h-4 text-blue-600" />
              Notes
            </Label>
            <Textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional notes"
              rows={2}
              className="border-gray-200 focus:border-blue-400 focus:ring-blue-400"
              disabled={updatecaseState.isLoading}
            />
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
              disabled={updatecaseState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={updatecaseState.isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2 min-w-[120px]"
            >
              {updatecaseState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Update Case
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateCasePopup;