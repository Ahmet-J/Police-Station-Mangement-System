import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getonecasefn } from "@/Redux/slice/dashboard backend/case folder/getonecase";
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
  CalendarClock,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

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

interface CaseData {
  id?: number;
  full_name?: string;
  case_number?: string;
  title?: string;
  description?: string;
  crime_type?: string;
  age?: number;
  status?: string;
  reporter_type?: string;
  eyewitness?: string;
  address?: string;
  closed_at?: string;
  evidence?: string;
  gender?: string;
  location?: string;
  notes?: string;
  phone?: string;
  opened_at?: string;
  createdAt?: string;
  updatedAt?: string;
  officer_id?: number;
  department_id?: number;
}

const Updatecase = () => {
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

  const [isSubmitting, setIsSubmitting] = useState(false);

  const getonecaseState = useSelector((state: RootState) => state.getonecase);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      dispatch(getonecasefn(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (getonecaseState.data && getonecaseState.isSuccess) {
      const caseData = getonecaseState.data as unknown as CaseData;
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
      });
    }
  }, [getonecaseState.data, getonecaseState.isSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Validate required fields
    if (!formData.case_number || !formData.title || !formData.full_name || !formData.crime_type) {
      toast.error("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }

    // Prepare data for API
    const data = {
      id: Number(id),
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

    // Here you would dispatch the update action
    console.log("Updating case:", data);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Case updated successfully");
      setIsSubmitting(false);
      navigate("/dashboard/case");
    }, 1500);
  };

  if (getonecaseState.isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading case details...</p>
        </div>
      </div>
    );
  }

  if (!getonecaseState.data) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Card className="w-full max-w-md dark:bg-gray-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <Briefcase className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Case Not Found</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                The case you're looking for doesn't exist or has been removed.
              </p>
              <Button
                onClick={() => navigate("/dashboard/case")}
                className="mt-4"
              >
                Back to Cases
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/dashboard/case")}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Briefcase className="w-8 h-8" />
              Update Case
            </h1>
            <p className="text-blue-100 mt-1">Edit case information</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <Card className="border-0 shadow-xl dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800 dark:text-gray-200">
            <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Case Information
          </CardTitle>
          <CardDescription className="dark:text-gray-400">
            Update the details below
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          {/* ID Display */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-700/50 dark:to-gray-700/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">Case ID</p>
            <p className="text-lg font-semibold dark:text-gray-200">#{id}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Case Number */}
              <div className="space-y-2">
                <Label htmlFor="case_number" className="flex items-center gap-2 dark:text-gray-300">
                  <Hash size={16} className="text-blue-600 dark:text-blue-400" />
                  Case Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="case_number"
                  name="case_number"
                  value={formData.case_number}
                  onChange={handleChange}
                  placeholder="e.g., CASE-2024-001"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  required
                />
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="flex items-center gap-2 dark:text-gray-300">
                  <Tag size={16} className="text-blue-600 dark:text-blue-400" />
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter case title"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  required
                />
              </div>

              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="full_name" className="flex items-center gap-2 dark:text-gray-300">
                  <User size={16} className="text-blue-600 dark:text-blue-400" />
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  required
                />
              </div>

              {/* Crime Type */}
              <div className="space-y-2">
                <Label htmlFor="crime_type" className="flex items-center gap-2 dark:text-gray-300">
                  <AlertCircle size={16} className="text-blue-600 dark:text-blue-400" />
                  Crime Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.crime_type}
                  onValueChange={(value) => handleSelectChange("crime_type", value)}
                >
                  <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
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
                  <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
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
                  <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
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
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2 dark:text-gray-300">
                  <Phone size={16} className="text-blue-600 dark:text-blue-400" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Reporter Type */}
              <div className="space-y-2">
                <Label htmlFor="reporter_type" className="dark:text-gray-300">Reporter Type</Label>
                <Select
                  value={formData.reporter_type}
                  onValueChange={(value) => handleSelectChange("reporter_type", value)}
                >
                  <SelectTrigger className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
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
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2 dark:text-gray-300">
                  <MapPin size={16} className="text-blue-600 dark:text-blue-400" />
                  Location
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter location (city/area)"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Address */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address" className="flex items-center gap-2 dark:text-gray-300">
                  <Home size={16} className="text-blue-600 dark:text-blue-400" />
                  Address
                </Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter full address"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Opened Date */}
              <div className="space-y-2">
                <Label htmlFor="opened_at" className="flex items-center gap-2 dark:text-gray-300">
                  <CalendarClock size={16} className="text-blue-600 dark:text-blue-400" />
                  Opened Date
                </Label>
                <Input
                  id="opened_at"
                  name="opened_at"
                  type="datetime-local"
                  value={formData.opened_at}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Closed Date */}
              <div className="space-y-2">
                <Label htmlFor="closed_at" className="flex items-center gap-2 dark:text-gray-300">
                  <Calendar size={16} className="text-blue-600 dark:text-blue-400" />
                  Closed Date
                </Label>
                <Input
                  id="closed_at"
                  name="closed_at"
                  type="datetime-local"
                  value={formData.closed_at}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>

              {/* Eyewitness */}
              <div className="space-y-2">
                <Label htmlFor="eyewitness" className="flex items-center gap-2 dark:text-gray-300">
                  <Eye size={16} className="text-blue-600 dark:text-blue-400" />
                  Eyewitness
                </Label>
                <Input
                  id="eyewitness"
                  name="eyewitness"
                  value={formData.eyewitness}
                  onChange={handleChange}
                  placeholder="Enter eyewitness name"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="flex items-center gap-2 dark:text-gray-300">
                <FileText size={16} className="text-blue-600 dark:text-blue-400" />
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter case description"
                rows={4}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Evidence */}
            <div className="space-y-2">
              <Label htmlFor="evidence" className="flex items-center gap-2 dark:text-gray-300">
                <Eye size={16} className="text-blue-600 dark:text-blue-400" />
                Evidence
              </Label>
              <Textarea
                id="evidence"
                name="evidence"
                value={formData.evidence}
                onChange={handleChange}
                placeholder="List any evidence"
                rows={3}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="flex items-center gap-2 dark:text-gray-300">
                <FileText size={16} className="text-blue-600 dark:text-blue-400" />
                Notes
              </Label>
              <Textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes"
                rows={3}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Required Fields Note */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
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
                className="border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                disabled={isSubmitting}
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
                    Update Case
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Updatecase;