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
import { creatingcrimefn, resetcrimeState } from "@/Redux/slice/dashboard backend/Crime folder/Newcrime";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  AlertCircle, 
  User, 
  Calendar, 
  Hash,
  Save,
  FileText,
  UserCircle,
  Briefcase
} from "lucide-react";

// Define interface for form data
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

const Createcrime = () => {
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

  const newcrimeState = useSelector((state: RootState) => state.createcrime);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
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

  useEffect(() => {
    if (newcrimeState.isLoading) {
      toast.loading("Creating crime record...", { id: toastId });
    }
    if (newcrimeState.isSuccess) {
      toast.success("Crime record created successfully", { id: toastId });
      navigate("/dashboard/crime");
    }
    if (newcrimeState.isError) {
      toast.error(newcrimeState.message || "Error creating crime record", { id: toastId });
    }
    dispatch(resetcrimeState());
  }, [newcrimeState.isLoading, newcrimeState.isSuccess, newcrimeState.isError, newcrimeState.message, dispatch, navigate]);

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/dashboard/crime")}
          className="dark:hover:bg-gray-800"
        >
          <ArrowLeft size={20} className="dark:text-gray-400" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Create New Crime Record</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add a new crime to the system</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-gray-200">
              <AlertCircle className="w-5 h-5" />
              Crime Information
            </CardTitle>
            <CardDescription className="dark:text-gray-400">
              Enter the details for the new crime record
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Crime Type - Required */}
              <div className="space-y-2">
                <Label htmlFor="crime_type" className="flex items-center gap-2 dark:text-gray-300">
                  <AlertCircle size={16} />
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

              {/* Full Name - Required */}
              <div className="space-y-2">
                <Label htmlFor="full_name" className="flex items-center gap-2 dark:text-gray-300">
                  <User size={16} />
                  Full Name <span className="text-red-500">*</span>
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

              {/* Age */}
              <div className="space-y-2">
                <Label htmlFor="age" className="dark:text-gray-300">Age</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  min="0"
                  max="150"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label htmlFor="gender" className="dark:text-gray-300">Gender</Label>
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
                <Label htmlFor="crime_date" className="flex items-center gap-2 dark:text-gray-300">
                  <Calendar size={16} />
                  Crime Date
                </Label>
                <Input
                  id="crime_date"
                  name="crime_date"
                  type="datetime-local"
                  value={formData.crime_date}
                  onChange={handleChange}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Reported At */}
              <div className="space-y-2">
                <Label htmlFor="reported_at" className="flex items-center gap-2 dark:text-gray-300">
                  <Calendar size={16} />
                  Reported At
                </Label>
                <Input
                  id="reported_at"
                  name="reported_at"
                  type="datetime-local"
                  value={formData.reported_at}
                  onChange={handleChange}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Case ID */}
              <div className="space-y-2">
                <Label htmlFor="case_id" className="flex items-center gap-2 dark:text-gray-300">
                  <Briefcase size={16} />
                  Case ID
                </Label>
                <Input
                  id="case_id"
                  name="case_id"
                  type="number"
                  value={formData.case_id}
                  onChange={handleChange}
                  placeholder="Enter case ID"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Reporting ID */}
              <div className="space-y-2">
                <Label htmlFor="reporting_id" className="flex items-center gap-2 dark:text-gray-300">
                  <Hash size={16} />
                  Reporting ID
                </Label>
                <Input
                  id="reporting_id"
                  name="reporting_id"
                  type="number"
                  value={formData.reporting_id}
                  onChange={handleChange}
                  placeholder="Enter reporting ID"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Officer ID */}
              <div className="space-y-2">
                <Label htmlFor="officer_id" className="flex items-center gap-2 dark:text-gray-300">
                  <UserCircle size={16} />
                  Officer ID
                </Label>
                <Input
                  id="officer_id"
                  name="officer_id"
                  type="number"
                  value={formData.officer_id}
                  onChange={handleChange}
                  placeholder="Enter officer ID"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="flex items-center gap-2 dark:text-gray-300">
                <FileText size={16} />
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter crime description"
                rows={4}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
              />
            </div>

            {/* Required Fields Note */}
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <span className="font-medium">Note:</span> Fields marked with <span className="text-red-500">*</span> are required
              </p>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard/crime")}
                className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={newcrimeState.isLoading}
                className="gap-2"
              >
                <Save size={16} />
                {newcrimeState.isLoading ? "Creating..." : "Create Crime Record"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Createcrime;