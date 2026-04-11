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
import { creatingcasefn, resetcaseState } from "@/Redux/slice/dashboard backend/case folder/Newcase";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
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
  CalendarClock
} from "lucide-react";

// Define interface for form data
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
}

const Newcase = () => {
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
  });

  const newcaseState = useSelector((state: RootState) => state.createcase);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const toastId = "newCase";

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
    if (!formData.case_number || !formData.title || !formData.full_name || !formData.crime_type) {
      toast.error("Please fill in all required fields");
      return;
    }

    const data = {
      full_name: formData.full_name,
      case_number: formData.case_number,
      title: formData.title,
      description: formData.description || undefined,
      crime_type: formData.crime_type,
      age: formData.age ? Number(formData.age) : undefined,
      status: formData.status,
      reporter_type: formData.reporter_type || undefined,
      opened_at: formData.opened_at ? new Date(formData.opened_at).toISOString() : undefined,
      eyewitness: formData.eyewitness || undefined,
      address: formData.address || undefined,
      closed_at: formData.closed_at ? new Date(formData.closed_at).toISOString() : undefined,
      evidence: formData.evidence || undefined,
      gender: formData.gender || undefined,
      location: formData.location || undefined,
      notes: formData.notes || undefined,
      phone: formData.phone ? Number(formData.phone) : undefined,
      officer_id: formData.officer_id ? Number(formData.officer_id) : undefined,
    };

    dispatch(creatingcasefn(data));
  };

  useEffect(() => {
    if (newcaseState.isLoading) {
      toast.loading("Creating case...", { id: toastId });
    }
    if (newcaseState.isSuccess) {
      toast.success("Case created successfully", { id: toastId });
      navigate("/dashboard/case");
    }
    if (newcaseState.isError) {
      toast.error(newcaseState.message || "Error creating case", { id: toastId });
    }
    dispatch(resetcaseState());
  }, [newcaseState, dispatch, navigate]);

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/dashboard/case")}
          className="dark:hover:bg-gray-800"
        >
          <ArrowLeft size={20} className="dark:text-gray-400" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Create New Case</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add a new case to the system</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-gray-200">
              <Briefcase className="w-5 h-5" />
              Case Information
            </CardTitle>
            <CardDescription className="dark:text-gray-400">
              Enter the details for the new case
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Case Number - Required */}
              <div className="space-y-2">
                <Label htmlFor="case_number" className="flex items-center gap-2 dark:text-gray-300">
                  <Hash size={16} />
                  Case Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="case_number"
                  name="case_number"
                  value={formData.case_number}
                  onChange={handleChange}
                  placeholder="Enter case number (e.g., CASE-2024-001)"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required
                />
              </div>

              {/* Title - Required */}
              <div className="space-y-2">
                <Label htmlFor="title" className="flex items-center gap-2 dark:text-gray-300">
                  <Tag size={16} />
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter case title"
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
                  placeholder="Enter full name of person"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                  required
                />
              </div>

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
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label htmlFor="status" className="dark:text-gray-300">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleSelectChange("status", value)}
                >
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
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

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2 dark:text-gray-300">
                  <Phone size={16} />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Reporter Type */}
              <div className="space-y-2">
                <Label htmlFor="reporter_type" className="dark:text-gray-300">Reporter Type</Label>
                <Select
                  value={formData.reporter_type}
                  onValueChange={(value) => handleSelectChange("reporter_type", value)}
                >
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue placeholder="Select reporter type" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="victim">Victim</SelectItem>
                    <SelectItem value="witness">Witness</SelectItem>
                    <SelectItem value="police">Police</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Officer ID */}
              <div className="space-y-2">
                <Label htmlFor="officer_id" className="dark:text-gray-300">Officer ID</Label>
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

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2 dark:text-gray-300">
                  <MapPin size={16} />
                  Location
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter location (city/area)"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Address */}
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
                  placeholder="Enter full address"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
                />
              </div>

              {/* Opened Date */}
              <div className="space-y-2">
                <Label htmlFor="opened_at" className="flex items-center gap-2 dark:text-gray-300">
                  <CalendarClock size={16} />
                  Opened Date
                </Label>
                <Input
                  id="opened_at"
                  name="opened_at"
                  type="datetime-local"
                  value={formData.opened_at}
                  onChange={handleChange}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Closed Date */}
              <div className="space-y-2">
                <Label htmlFor="closed_at" className="flex items-center gap-2 dark:text-gray-300">
                  <Calendar size={16} />
                  Closed Date
                </Label>
                <Input
                  id="closed_at"
                  name="closed_at"
                  type="datetime-local"
                  value={formData.closed_at}
                  onChange={handleChange}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Eyewitness */}
              <div className="space-y-2">
                <Label htmlFor="eyewitness" className="flex items-center gap-2 dark:text-gray-300">
                  <Eye size={16} />
                  Eyewitness
                </Label>
                <Input
                  id="eyewitness"
                  name="eyewitness"
                  value={formData.eyewitness}
                  onChange={handleChange}
                  placeholder="Enter eyewitness name"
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
                placeholder="Enter case description"
                rows={4}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
              />
            </div>

            {/* Evidence */}
            <div className="space-y-2">
              <Label htmlFor="evidence" className="flex items-center gap-2 dark:text-gray-300">
                <Eye size={16} />
                Evidence
              </Label>
              <Textarea
                id="evidence"
                name="evidence"
                value={formData.evidence}
                onChange={handleChange}
                placeholder="List any evidence"
                rows={3}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400"
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="flex items-center gap-2 dark:text-gray-300">
                <FileText size={16} />
                Notes
              </Label>
              <Textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes"
                rows={3}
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
                onClick={() => navigate("/dashboard/case")}
                className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                disabled={newcaseState.isLoading}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={newcaseState.isLoading}
                className="gap-2"
              >
                <Save size={16} />
                {newcaseState.isLoading ? "Creating..." : "Create Case"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Newcase;