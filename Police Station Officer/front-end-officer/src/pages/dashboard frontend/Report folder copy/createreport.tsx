import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { creatingreportfn, resetreportState } from "@/Redux/slice/dashboard backend/Report folder/createreport";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Save,
  Hash,
  FileText,
  User,
  Briefcase,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface ReportFormData {
  report_number: string;
  title: string;
  details: string;
  report_type: string;
  full_name: string;
  reporter_type: string;
  case_id: string;
}

const Createreport = () => {
  const [formData, setFormData] = useState<ReportFormData>({
    report_number: "",
    title: "",
    details: "",
    report_type: "",
    full_name: "",
    reporter_type: "",
    case_id: "",
  });

  const createreportState = useSelector((state: RootState) => state.createreport);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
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

  useEffect(() => {
    if (createreportState.isLoading) {
      toast.loading("Creating report...", { id: toastId });
    }
    if (createreportState.isSuccess) {
      toast.success("Report created successfully", { id: toastId });
      navigate("/dashboard/report");
    }
    if (createreportState.isError) {
      toast.error(createreportState.message, { id: toastId });
    }
    dispatch(resetreportState());
  }, [createreportState, dispatch, navigate]);

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/report")} className="dark:hover:bg-gray-800">
          <ArrowLeft size={20} className="dark:text-gray-400" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Create New Report</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add a new report to the system</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="dark:text-gray-200">Report Information</CardTitle>
            <CardDescription className="dark:text-gray-400">Enter the details for the new report</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report_number" className="flex items-center gap-2 dark:text-gray-300">
                  <Hash size={16} /> Report Number <span className="text-red-500">*</span>
                </Label>
                <Input 
                  id="report_number" 
                  name="report_number" 
                  value={formData.report_number} 
                  onChange={handleChange} 
                  placeholder="e.g., RPT-2024-001" 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="case_id" className="flex items-center gap-2 dark:text-gray-300">
                  <Briefcase size={16} /> Case ID <span className="text-red-500">*</span>
                </Label>
                <Input 
                  id="case_id" 
                  name="case_id" 
                  type="number" 
                  value={formData.case_id} 
                  onChange={handleChange} 
                  placeholder="Enter case ID" 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="flex items-center gap-2 dark:text-gray-300">
                  <FileText size={16} /> Title <span className="text-red-500">*</span>
                </Label>
                <Input 
                  id="title" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  placeholder="Enter report title" 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="full_name" className="flex items-center gap-2 dark:text-gray-300">
                  <User size={16} /> Full Name <span className="text-red-500">*</span>
                </Label>
                <Input 
                  id="full_name" 
                  name="full_name" 
                  value={formData.full_name} 
                  onChange={handleChange} 
                  placeholder="Enter full name" 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="report_type" className="dark:text-gray-300">Report Type</Label>
                <Select value={formData.report_type} onValueChange={(value) => handleSelectChange("report_type", value)}>
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="incident">Incident</SelectItem>
                    <SelectItem value="investigation">Investigation</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reporter_type" className="dark:text-gray-300">Reporter Type</Label>
                <Select value={formData.reporter_type} onValueChange={(value) => handleSelectChange("reporter_type", value)}>
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue placeholder="Select reporter" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="officer">Officer</SelectItem>
                    <SelectItem value="civilian">Civilian</SelectItem>
                    <SelectItem value="witness">Witness</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="details" className="dark:text-gray-300">Details</Label>
              <Textarea 
                id="details" 
                name="details" 
                value={formData.details} 
                onChange={handleChange} 
                rows={5} 
                placeholder="Enter report details..." 
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate("/dashboard/report")}
                className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createreportState.isLoading}>
                {createreportState.isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                {createreportState.isLoading ? "Creating..." : "Create Report"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Createreport;