import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { creatingreportfn, resetreportState } from "@/Redux/slice/dashboard backend/Report folder/createreport";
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
  FileText,
  User,
  Briefcase,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

interface CreateReportPopupProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface ReportFormData {
  report_number: string;
  title: string;
  details: string;
  report_type: string;
  full_name: string;
  reporter_type: string;
  case_id: string;
}

const CreateReportPopup = ({ open, onClose, onSuccess }: CreateReportPopupProps) => {
  const [formData, setFormData] = useState<ReportFormData>({
    report_number: "",
    title: "",
    details: "",
    report_type: "",
    full_name: "",
    reporter_type: "",
    case_id: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const createreportState = useSelector((state: RootState) => state.createreport);
  const toastId = "newReport";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.report_number || !formData.title || !formData.full_name || !formData.case_id) {
      toast.error("Please fill in all required fields");
      return;
    }

    const data = {
      report_number: formData.report_number,
      title: formData.title,
      details: formData.details || undefined,
      report_type: formData.report_type || undefined,
      full_name: formData.full_name,
      reporter_type: formData.reporter_type || undefined,
      case_id: Number(formData.case_id),
    };

    dispatch(creatingreportfn(data));
  };

  const handleClose = () => {
    if (!createreportState.isLoading) {
      setFormData({
        report_number: "",
        title: "",
        details: "",
        report_type: "",
        full_name: "",
        reporter_type: "",
        case_id: "",
      });
      onClose();
      dispatch(resetreportState());
    }
  };

  useEffect(() => {
    if (createreportState.isLoading) {
      toast.loading("Creating report...", { id: toastId });
    }
    if (createreportState.isSuccess) {
      toast.success("Report created successfully", { id: toastId });
      onSuccess();
      handleClose();
    }
    if (createreportState.isError) {
      toast.error(createreportState.message, { id: toastId });
    }
  }, [createreportState, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
           <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-amber-600  -mx-6 -mt-6 px-6 py-4  rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <FileText className="w-6 h-6" />
            Create New Report
          </DialogTitle>
          <DialogDescription className="text-amber-100">
            Add a new report to the system
          </DialogDescription>
        
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Report Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Hash className="w-4 h-4 text-amber-600" />
                Report Number <span className="text-red-500">*</span>
              </Label>
              <Input
                name="report_number"
                value={formData.report_number}
                onChange={handleChange}
                placeholder="e.g., RPT-2024-001"
                className="border-gray-200 focus:border-amber-400 focus:ring-amber-400"
                required
              />
            </div>

            {/* Case ID */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <Briefcase className="w-4 h-4 text-amber-600" />
                Case ID <span className="text-red-500">*</span>
              </Label>
              <Input
                name="case_id"
                type="number"
                value={formData.case_id}
                onChange={handleChange}
                placeholder="Enter case ID"
                className="border-gray-200 focus:border-amber-400 focus:ring-amber-400"
                required
              />
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <FileText className="w-4 h-4 text-amber-600" />
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter report title"
                className="border-gray-200 focus:border-amber-400 focus:ring-amber-400"
                required
              />
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-amber-600" />
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="border-gray-200 focus:border-amber-400 focus:ring-amber-400"
                required
              />
            </div>

            {/* Report Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <FileText className="w-4 h-4 text-amber-600" />
                Report Type
              </Label>
              <Select
                value={formData.report_type}
                onValueChange={(value) => handleSelectChange("report_type", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-amber-400 focus:ring-amber-400">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="incident">Incident</SelectItem>
                  <SelectItem value="investigation">Investigation</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Reporter Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1 text-sm font-medium">
                <User className="w-4 h-4 text-amber-600" />
                Reporter Type
              </Label>
              <Select
                value={formData.reporter_type}
                onValueChange={(value) => handleSelectChange("reporter_type", value)}
              >
                <SelectTrigger className="border-gray-200 focus:border-amber-400 focus:ring-amber-400">
                  <SelectValue placeholder="Select reporter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="officer">Officer</SelectItem>
                  <SelectItem value="civilian">Civilian</SelectItem>
                  <SelectItem value="witness">Witness</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-sm font-medium">
              <FileText className="w-4 h-4 text-amber-600" />
              Details
            </Label>
            <Textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              placeholder="Enter report details..."
              rows={5}
              className="border-gray-200 focus:border-amber-400 focus:ring-amber-400"
            />
          </div>

          {/* Required Fields Note */}
          <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
            <p className="text-sm text-amber-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={createreportState.isLoading}
              className="border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createreportState.isLoading}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white gap-2 min-w-[120px]"
            >
              {createreportState.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Report
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateReportPopup;