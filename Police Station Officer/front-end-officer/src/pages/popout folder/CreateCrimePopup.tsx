import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { creatingcrimefn, resetcrimeState } from "@/Redux/slice/dashboard backend/Crime folder/Newcrime";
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
  X,
} from "lucide-react";
import toast from "react-hot-toast";

interface CreateCrimePopupProps {
  open: boolean;
  onClose: () => void;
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

const CreateCrimePopup = ({ open, onClose, onSuccess }: CreateCrimePopupProps) => {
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
  const newcrimeState = useSelector((state: RootState) => state.createcrime);
  const toastId = "newCrime";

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

    const data = {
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

    dispatch(creatingcrimefn(data));
  };

  const handleClose = () => {
    if (!newcrimeState.isLoading) {
      setFormData({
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
      onClose();
      dispatch(resetcrimeState());
    }
  };

  useEffect(() => {
    if (newcrimeState.isLoading) {
      toast.loading("Creating crime record...", { id: toastId });
    }
    if (newcrimeState.isSuccess) {
      toast.success("Crime record created successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (newcrimeState.isError) {
      toast.error(newcrimeState.message || "Error creating crime record", { id: toastId });
    }
  }, [newcrimeState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
         <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-red-600  -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <AlertCircle className="w-6 h-6" />
            Create New Crime Record
          </DialogTitle>
          <DialogDescription className="text-red-100">
            Add a new crime to the system
          </DialogDescription>
         
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Crime Type - Required */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-red-600" />
                Crime Type <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.crime_type}
                onValueChange={(value) => handleSelectChange("crime_type", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-red-400 focus:ring-red-400">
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

            {/* Full Name - Required */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-red-600" />
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
                required
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-red-600" />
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
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <UserCircle className="w-4 h-4 text-red-600" />
                Gender
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => handleSelectChange("gender", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-red-400 focus:ring-red-400">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Crime Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-red-600" />
                Crime Date
              </Label>
              <Input
                name="crime_date"
                type="datetime-local"
                value={formData.crime_date}
                onChange={handleChange}
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
              />
            </div>

            {/* Reported At */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Calendar className="w-4 h-4 text-red-600" />
                Reported At
              </Label>
              <Input
                name="reported_at"
                type="datetime-local"
                value={formData.reported_at}
                onChange={handleChange}
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
              />
            </div>

            {/* Case ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Briefcase className="w-4 h-4 text-red-600" />
                Case ID
              </Label>
              <Input
                name="case_id"
                type="number"
                value={formData.case_id}
                onChange={handleChange}
                placeholder="Enter case ID"
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
              />
            </div>

            {/* Reporting ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-red-600" />
                Reporting ID
              </Label>
              <Input
                name="reporting_id"
                type="number"
                value={formData.reporting_id}
                onChange={handleChange}
                placeholder="Enter reporting ID"
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
              />
            </div>

            {/* Officer ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <UserCircle className="w-4 h-4 text-red-600" />
                Officer ID
              </Label>
              <Input
                name="officer_id"
                type="number"
                value={formData.officer_id}
                onChange={handleChange}
                placeholder="Enter officer ID"
                className="border-gray-200 focus:border-red-400 focus:ring-red-400"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <FileText className="w-4 h-4 text-red-600" />
              Description
            </Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter crime description"
              rows={4}
              className="border-gray-200 focus:border-red-400 focus:ring-red-400"
            />
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
            <p className="text-sm text-red-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={newcrimeState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={newcrimeState.isLoading}
              className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white gap-2 min-w-[120px]"
            >
              {newcrimeState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Crime
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCrimePopup;