import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { updatecrimeFn, resetUpdatecrime } from "@/Redux/slice/dashboard backend/Crime folder/Updatecrime";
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
  AlertCircle,
  User,
  Calendar,
  Hash,
  Save,
  FileText,
  UserCircle,
  Briefcase,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

interface Crime {
  id: number;
  crime_type: string;
  description: string;
  crime_date: string;
  reported_at: string;
  full_name: string;
  age: number;
  gender: string;
  is_deleted: boolean;
  case_id: number;
  reporting_id: number;
  officer_id: number;
  createdAt: string;
  updatedAt: string;
}

interface UpdateCrimePopupProps {
  open: boolean;
  onClose: () => void;
  crimeData: Crime | null;
  onSuccess: () => void;
}

interface CrimeFormData {
  crime_type: string;
  description: string;
  crime_date: string;
  reported_at: string;
  full_name: string;
  age: string;
  gender: string;
  case_id: string;
  reporting_id: string;
  officer_id: string;
}

const UpdateCrimePopup = ({ open, onClose, crimeData, onSuccess }: UpdateCrimePopupProps) => {
  const [formData, setFormData] = useState<CrimeFormData>({
    crime_type: "",
    description: "",
    crime_date: "",
    reported_at: "",
    full_name: "",
    age: "",
    gender: "",
    case_id: "",
    reporting_id: "",
    officer_id: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const updatecrimeState = useSelector((state: RootState) => state.updatecrime);
  const toastId = "updateCrimePopup";

  useEffect(() => {
    if (crimeData) {
      setFormData({
        crime_type: crimeData.crime_type || "",
        description: crimeData.description || "",
        crime_date: crimeData.crime_date ? crimeData.crime_date.slice(0, 16) : "",
        reported_at: crimeData.reported_at ? crimeData.reported_at.slice(0, 16) : "",
        full_name: crimeData.full_name || "",
        age: crimeData.age?.toString() || "",
        gender: crimeData.gender || "",
        case_id: crimeData.case_id?.toString() || "",
        reporting_id: crimeData.reporting_id?.toString() || "",
        officer_id: crimeData.officer_id?.toString() || "",
      });
    }
  }, [crimeData]);

  // Handle Redux state changes
  useEffect(() => {
    if (updatecrimeState.isLoading) {
      toast.loading("Updating crime record...", { id: toastId });
    }
    if (updatecrimeState.isSuccess) {
      toast.success("Crime record updated successfully", { id: toastId });
      dispatch(resetUpdatecrime());
      onSuccess();
      onClose();
    }
    if (updatecrimeState.isError) {
      toast.error(updatecrimeState.message || "Error updating crime record", { id: toastId });
      dispatch(resetUpdatecrime());
    }
  }, [updatecrimeState.isLoading, updatecrimeState.isSuccess, updatecrimeState.isError, updatecrimeState.message, dispatch, onSuccess, onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.crime_type || !formData.full_name) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!crimeData?.id) {
      toast.error("No crime ID found");
      return;
    }

    const data = {
      id: crimeData.id,
      crime_type: formData.crime_type,
      description: formData.description || undefined,
      crime_date: formData.crime_date ? new Date(formData.crime_date).toISOString() : undefined,
      reported_at: formData.reported_at ? new Date(formData.reported_at).toISOString() : undefined,
      full_name: formData.full_name,
      age: formData.age ? Number(formData.age) : undefined,
      gender: formData.gender || undefined,
      case_id: formData.case_id ? Number(formData.case_id) : undefined,
      reporting_id: formData.reporting_id ? Number(formData.reporting_id) : undefined,
      officer_id: formData.officer_id ? Number(formData.officer_id) : undefined,
    };

    dispatch(updatecrimeFn(data));
  };

  const handleClose = () => {
    if (!updatecrimeState.isLoading) {
      onClose();
    }
  };

  if (!crimeData) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded-xs">
        <DialogHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <AlertCircle className="w-6 h-6" />
            Update Crime Record
          </DialogTitle>
          <DialogDescription className="text-blue-100">
            Edit crime information
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* ID Display */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200 dark:bg-gray-700/50 dark:border-gray-600">
            <p className="text-sm text-gray-500 dark:text-gray-400">Crime ID</p>
            <p className="text-lg font-semibold dark:text-gray-200">#{crimeData.id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Crime Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Crime Type <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.crime_type}
                onValueChange={(value) => handleSelectChange("crime_type", value)}
              >
                <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                  <SelectValue placeholder="Select crime type" />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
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

            {/* Full Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                required
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Age
              </Label>
              <Input
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <UserCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Gender
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => handleSelectChange("gender", value)}
              >
                <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Crime Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Crime Date
              </Label>
              <Input
                name="crime_date"
                type="datetime-local"
                value={formData.crime_date}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Reported At */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Reported At
              </Label>
              <Input
                name="reported_at"
                type="datetime-local"
                value={formData.reported_at}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Case ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Case ID
              </Label>
              <Input
                name="case_id"
                type="number"
                value={formData.case_id}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Reporting ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <Hash className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Reporting ID
              </Label>
              <Input
                name="reporting_id"
                type="number"
                value={formData.reporting_id}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Officer ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
                <UserCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Officer ID
              </Label>
              <Input
                name="officer_id"
                type="number"
                value={formData.officer_id}
                onChange={handleChange}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium dark:text-gray-300">
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Description
            </Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={updatecrimeState.isLoading}
              className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={updatecrimeState.isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2 min-w-[120px]"
            >
              {updatecrimeState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Update Crime
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateCrimePopup;