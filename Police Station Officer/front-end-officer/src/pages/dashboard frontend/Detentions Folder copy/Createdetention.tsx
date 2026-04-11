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
import { creatingdetentionfn, resetdetentionState } from "@/Redux/slice/dashboard backend/Detention Folder/createdetnetion";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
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
} from "lucide-react";

// Define interface for form data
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

const Createdetention = () => {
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

  const createdetentionState = useSelector((state: RootState) => state.createdetention);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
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

  useEffect(() => {
    if (createdetentionState.isLoading) {
      toast.loading("Creating detention record...", { id: toastId });
    }
    if (createdetentionState.isSuccess) {
      toast.success("Detention record created successfully", { id: toastId });
      navigate("/dashboard/detention");
    }
    if (createdetentionState.isError) {
      toast.error(createdetentionState.message || "Error creating detention record", { id: toastId });
    }
    dispatch(resetdetentionState());
  }, [createdetentionState, dispatch, navigate]);

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/dashboard/detention")}
          className="dark:hover:bg-gray-800"
        >
          <ArrowLeft size={20} className="dark:text-gray-400" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Create New Detention Record</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add a new detention record to the system</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-gray-200">
              <UserCircle className="w-5 h-5" />
              Detention Information
            </CardTitle>
            <CardDescription className="dark:text-gray-400">
              Enter the details for the new detention record
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Detention Number - Required */}
              <div className="space-y-2">
                <Label htmlFor="detention_number" className="flex items-center gap-2 dark:text-gray-300">
                  <Hash size={16} />
                  Detention Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="detention_number"
                  name="detention_number"
                  value={formData.detention_number}
                  onChange={handleChange}
                  placeholder="e.g., DET-2024-001"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">Format: XXX-YYYY-NNN (e.g., DET-2024-001)</p>
              </div>

              {/* Case ID - Required */}
              <div className="space-y-2">
                <Label htmlFor="case_id" className="flex items-center gap-2 dark:text-gray-300">
                  <Briefcase size={16} />
                  Case ID <span className="text-red-500">*</span>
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

              {/* Mother's Name - Required */}
              <div className="space-y-2">
                <Label htmlFor="mothers_name" className="flex items-center gap-2 dark:text-gray-300">
                  <Baby size={16} />
                  Mother's Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="mothers_name"
                  name="mothers_name"
                  value={formData.mothers_name}
                  onChange={handleChange}
                  placeholder="Enter mother's name"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required
                />
              </div>

              {/* Age - Required */}
              <div className="space-y-2">
                <Label htmlFor="age" className="dark:text-gray-300">Age <span className="text-red-500">*</span></Label>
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
                  required
                />
              </div>

              {/* Gender - Optional */}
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

              {/* Detention Reason - Required */}
              <div className="space-y-2">
                <Label htmlFor="detention_reason" className="flex items-center gap-2 dark:text-gray-300">
                  <AlertCircle size={16} />
                  Detention Reason <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="detention_reason"
                  name="detention_reason"
                  value={formData.detention_reason}
                  onChange={handleChange}
                  placeholder="Enter reason for detention"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required
                />
              </div>

              {/* Detention Location - Required */}
              <div className="space-y-2">
                <Label htmlFor="detention_location" className="flex items-center gap-2 dark:text-gray-300">
                  <MapPin size={16} />
                  Detention Location <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="detention_location"
                  name="detention_location"
                  value={formData.detention_location}
                  onChange={handleChange}
                  placeholder="Enter detention location"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required
                />
              </div>

              {/* Cell Number - Optional */}
              <div className="space-y-2">
                <Label htmlFor="cell_number" className="flex items-center gap-2 dark:text-gray-300">
                  <DoorOpen size={16} />
                  Cell Number
                </Label>
                <Input
                  id="cell_number"
                  name="cell_number"
                  value={formData.cell_number}
                  onChange={handleChange}
                  placeholder="e.g., C-12, B-05"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Address - Optional */}
              <div className="space-y-2">
                <Label htmlFor="address" className="flex items-center gap-2 dark:text-gray-300">
                  <Home size={16} />
                  Address
                </Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Arrested Day - Required */}
              <div className="space-y-2">
                <Label htmlFor="arrested_day" className="flex items-center gap-2 dark:text-gray-300">
                  <Calendar size={16} />
                  Arrested Day <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="arrested_day"
                  name="arrested_day"
                  type="datetime-local"
                  value={formData.arrested_day}
                  onChange={handleChange}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  required
                />
              </div>

              {/* Release Day - Optional */}
              <div className="space-y-2">
                <Label htmlFor="release_day" className="flex items-center gap-2 dark:text-gray-300">
                  <Clock size={16} />
                  Release Day
                </Label>
                <Input
                  id="release_day"
                  name="release_day"
                  type="datetime-local"
                  value={formData.release_day}
                  onChange={handleChange}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Medical Condition - Optional */}
              <div className="space-y-2">
                <Label htmlFor="medical_condition" className="flex items-center gap-2 dark:text-gray-300">
                  <Stethoscope size={16} />
                  Medical Condition
                </Label>
                <Input
                  id="medical_condition"
                  name="medical_condition"
                  value={formData.medical_condition}
                  onChange={handleChange}
                  placeholder="Enter medical condition"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Lawyer Name - Optional */}
              <div className="space-y-2">
                <Label htmlFor="lawyer_name" className="flex items-center gap-2 dark:text-gray-300">
                  <Scale size={16} />
                  Lawyer Name
                </Label>
                <Input
                  id="lawyer_name"
                  name="lawyer_name"
                  value={formData.lawyer_name}
                  onChange={handleChange}
                  placeholder="Enter lawyer name"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Lawyer Contact - Optional */}
              <div className="space-y-2">
                <Label htmlFor="lawyer_contact" className="flex items-center gap-2 dark:text-gray-300">
                  <Phone size={16} />
                  Lawyer Contact
                </Label>
                <Input
                  id="lawyer_contact"
                  name="lawyer_contact"
                  value={formData.lawyer_contact}
                  onChange={handleChange}
                  placeholder="Enter lawyer phone number"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Description - Required */}
            <div className="space-y-2">
              <Label htmlFor="description" className="flex items-center gap-2 dark:text-gray-300">
                <FileText size={16} />
                Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter detailed description"
                rows={4}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                required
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
                onClick={() => navigate("/dashboard/detention")}
                className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createdetentionState.isLoading}
                className="gap-2"
              >
                <Save size={16} />
                {createdetentionState.isLoading ? "Creating..." : "Create Detention Record"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Createdetention;