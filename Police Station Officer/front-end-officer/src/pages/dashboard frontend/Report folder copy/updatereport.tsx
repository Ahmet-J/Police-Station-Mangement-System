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
import { getonereportfn } from "@/Redux/slice/dashboard backend/Report folder/getonereport";
import { updatereportFn, resetreportofficer } from "@/Redux/slice/dashboard backend/Report folder/updatereport";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Save,
  Hash,
  FileText,
  User,
  Briefcase,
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

interface ReportData {
  id: number;
  report_number: string;
  title: string;
  details: string;
  report_type: string;
  full_name: string;
  reporter_type: string;
  case_id: number;
}

const Updatereport = () => {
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
  const navigate = useNavigate();
  const { id } = useParams();

  const getonereportState = useSelector((state: RootState) => state.getonereport);
  const updatereportState = useSelector((state: RootState) => state.updatereport);
  
  const toastId = "updateReport";

  useEffect(() => {
    if (id) dispatch(getonereportfn(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (getonereportState.data && getonereportState.isSuccess) {
      const r = getonereportState.data as ReportData;
      setFormData({
        report_number: r.report_number || "",
        title: r.title || "",
        details: r.details || "",
        report_type: r.report_type || "",
        full_name: r.full_name || "",
        reporter_type: r.reporter_type || "",
        case_id: r.case_id?.toString() || "",
      });
    }
  }, [getonereportState.data, getonereportState.isSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      id: Number(id),
      report_number: formData.report_number,
      title: formData.title,
      details: formData.details || undefined,
      report_type: formData.report_type || undefined,
      full_name: formData.full_name,
      reporter_type: formData.reporter_type || undefined,
      case_id: Number(formData.case_id),
    };

    dispatch(updatereportFn(data));
  };

  useEffect(() => {
    if (updatereportState.isLoading) toast.loading("Updating...", { id: toastId });
    if (updatereportState.isSuccess) {
      toast.success("Report updated successfully", { id: toastId });
      navigate("/dashboard/report");
      dispatch(resetreportofficer());
    }
    if (updatereportState.isError) {
      toast.error(updatereportState.message, { id: toastId });
      dispatch(resetreportofficer());
    }
  }, [updatereportState, dispatch, navigate]);

  if (getonereportState.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin dark:text-gray-400" />
      </div>
    );
  }

  if (!getonereportState.data) {
    return (
      <div className="flex justify-center items-center h-64 p-6">
        <Card className="dark:bg-gray-800">
          <CardContent className="pt-6 text-center">
            <p className="dark:text-gray-300">Report not found</p>
            <Button className="mt-4" onClick={() => navigate("/dashboard/report")}>
              Back to Reports
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/report")} className="dark:hover:bg-gray-800">
          <ArrowLeft className="dark:text-gray-400" />
        </Button>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Update Report #{id}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardContent className="space-y-6 pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Report Number *</Label>
                <Input 
                  name="report_number" 
                  value={formData.report_number} 
                  onChange={handleChange} 
                  required 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Case ID *</Label>
                <Input 
                  name="case_id" 
                  type="number" 
                  value={formData.case_id} 
                  onChange={handleChange} 
                  required 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Title *</Label>
                <Input 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  required 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Full Name *</Label>
                <Input 
                  name="full_name" 
                  value={formData.full_name} 
                  onChange={handleChange} 
                  required 
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Report Type</Label>
                <Select value={formData.report_type} onValueChange={(v) => handleSelectChange("report_type", v)}>
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue />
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
                <Label className="dark:text-gray-300">Reporter Type</Label>
                <Select value={formData.reporter_type} onValueChange={(v) => handleSelectChange("reporter_type", v)}>
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue />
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
              <Label className="dark:text-gray-300">Details</Label>
              <Textarea 
                name="details" 
                value={formData.details} 
                onChange={handleChange} 
                rows={5} 
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate("/dashboard/report")}
                className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={updatereportState.isLoading}>
                {updatereportState.isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                {updatereportState.isLoading ? "Updating..." : "Update"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Updatereport;