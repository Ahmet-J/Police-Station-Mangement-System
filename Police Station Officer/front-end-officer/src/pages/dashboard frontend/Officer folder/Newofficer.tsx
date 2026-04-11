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
import { creatingofficerfn, resetofficerState } from "@/Redux/slice/Dashboard back/Officer folder/newofficer";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Mail, Phone, Badge as BadgeIcon, MapPin, Key, Shield, Save } from "lucide-react";

const Newofficer = () => {
  // Dhammaan fields-ka oo dhan bilowgooda wax buuxi (empty string ma noqon karo sababtoo ah backend waa required)
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    address: "",
    rank: "",
    station_id: "",
    badgeNumber: "",
    department_id: "",
    phone: "",
    isActive: "true",
  });

  const [validationErrors, setValidationErrors] = useState({
    password: "",
    email: "",
    badgeNumber: "",
    address: "",
    rank: "",
    department_id: "",
    station_id: "",
    phone: "",
  });

  const newofficerState = useSelector((state: RootState) => state.newofficer);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const toastId = "newOfficer";

  const validateForm = () => {
    let isValid = true;
    const errors = {
      password: "",
      email: "",
      badgeNumber: "",
      address: "",
      rank: "",
      department_id: "",
      station_id: "",
      phone: "",
    };

    // Password validation
    if (formData.password.length < 3) {
      errors.password = "Password must be at least 3 characters";
      isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Badge Number validation
    if (!formData.badgeNumber.trim()) {
      errors.badgeNumber = "Badge number is required";
      isValid = false;
    }

    // Address validation - BACKEND REQUIRED
    if (!formData.address.trim()) {
      errors.address = "Address is required";
      isValid = false;
    }

    // Rank validation - BACKEND REQUIRED
    if (!formData.rank) {
      errors.rank = "Rank is required";
      isValid = false;
    }

    // Department ID validation - BACKEND REQUIRED
    if (!formData.department_id) {
      errors.department_id = "Department ID is required";
      isValid = false;
    }

    // Station ID validation - BACKEND REQUIRED
    if (!formData.station_id) {
      errors.station_id = "Station ID is required";
      isValid = false;
    }

    // Phone validation - BACKEND REQUIRED
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
      isValid = false;
    }

    setValidationErrors(errors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear validation error when user types
    if (e.target.name === 'password' || e.target.name === 'email' || e.target.name === 'badgeNumber' ||
        e.target.name === 'address' || e.target.name === 'phone' || e.target.name === 'department_id' ||
        e.target.name === 'station_id') {
      setValidationErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
    // Clear validation error for rank
    if (name === 'rank') {
      setValidationErrors(prev => ({ ...prev, rank: '' }));
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    
    // Hubi in dhammaan fields-ka required ay buuxaan
    if (!formData.full_name || !formData.email || !formData.password || !formData.badgeNumber ||
        !formData.address || !formData.rank || !formData.department_id || !formData.station_id || !formData.phone) {
      toast.error("Please fill in all required fields (All fields are required)");
      return;
    }

    if (!validateForm()) {
      toast.error("Please fix validation errors");
      return;
    }

    const data = {
      full_name: formData.full_name,
      email: formData.email,
      password: formData.password,
      address: formData.address, // required now
      rank: formData.rank, // required now
      station_id: Number(formData.station_id), // required now
      badgeNumber: formData.badgeNumber,
      department_id: Number(formData.department_id), // required now
      phone: formData.phone, // required now
      isActive: formData.isActive === "true",
    };
    
    console.log("Submitting officer data:", data);
    dispatch(creatingofficerfn(data));
  };

  useEffect(() => {
    if (newofficerState.isLoading) {
      toast.loading("Creating officer...", { id: toastId });
    }
    if (newofficerState.isSuccess) {
      toast.success("Officer created successfully", { id: toastId });
      navigate("/dashboard/officer");
    }
    if (newofficerState.isError) {
      toast.error(newofficerState.message || "Failed to create officer", { id: toastId });
    }
    
    const timer = setTimeout(() => {
      dispatch(resetofficerState());
    }, 3000);

    return () => clearTimeout(timer);
  }, [newofficerState.isLoading, newofficerState.isSuccess, newofficerState.isError, newofficerState.message, dispatch, navigate]);

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/dashboard/officer")}
          type="button"
          className="dark:hover:bg-gray-800"
        >
          <ArrowLeft size={20} className="dark:text-gray-400" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Create New Officer</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add a new police officer to the system</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-gray-200">
              <User className="w-5 h-5" />
              Officer Information
            </CardTitle>
            <CardDescription className="dark:text-gray-400">
              Enter the details for the new officer (All fields are required)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              {/* Email - Required */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2 dark:text-gray-300">
                  <Mail size={16} />
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.email ? "border-red-500" : ""}`}
                  required
                />
                {validationErrors.email && (
                  <p className="text-xs text-red-500">{validationErrors.email}</p>
                )}
              </div>

              {/* Password - Required */}
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2 dark:text-gray-300">
                  <Key size={16} />
                  Password <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.password ? "border-red-500" : ""}`}
                  required
                  minLength={3}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Minimum 3 characters
                </p>
                {validationErrors.password && (
                  <p className="text-xs text-red-500">{validationErrors.password}</p>
                )}
              </div>

              {/* Badge Number - Required */}
              <div className="space-y-2">
                <Label htmlFor="badgeNumber" className="flex items-center gap-2 dark:text-gray-300">
                  <BadgeIcon size={16} />
                  Badge Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="badgeNumber"
                  name="badgeNumber"
                  value={formData.badgeNumber}
                  onChange={handleChange}
                  placeholder="Enter badge number"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.badgeNumber ? "border-red-500" : ""}`}
                  required
                />
                {validationErrors.badgeNumber && (
                  <p className="text-xs text-red-500">{validationErrors.badgeNumber}</p>
                )}
              </div>

              {/* Rank - Required now */}
              <div className="space-y-2">
                <Label htmlFor="rank" className="flex items-center gap-2 dark:text-gray-300">
                  <Shield size={16} />
                  Rank <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.rank}
                  onValueChange={(value) => handleSelectChange("rank", value)}
                >
                  <SelectTrigger className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 ${validationErrors.rank ? "border-red-500" : ""}`}>
                    <SelectValue placeholder="Select rank" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="officer">Police Officer</SelectItem>
                    <SelectItem value="sergeant">Sergeant</SelectItem>
                    <SelectItem value="lieutenant">Lieutenant</SelectItem>
                    <SelectItem value="captain">Captain</SelectItem>
                    <SelectItem value="inspector">Inspector</SelectItem>
                    <SelectItem value="chief">Chief</SelectItem>
                  </SelectContent>
                </Select>
                {validationErrors.rank && (
                  <p className="text-xs text-red-500">{validationErrors.rank}</p>
                )}
              </div>

              {/* Department ID - Required now */}
              <div className="space-y-2">
                <Label htmlFor="department_id" className="flex items-center gap-2 dark:text-gray-300">
                  Department ID <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="department_id"
                  name="department_id"
                  type="number"
                  value={formData.department_id}
                  onChange={handleChange}
                  placeholder="Enter department ID"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.department_id ? "border-red-500" : ""}`}
                  required
                />
                {validationErrors.department_id && (
                  <p className="text-xs text-red-500">{validationErrors.department_id}</p>
                )}
              </div>

              {/* Station ID - Required now */}
              <div className="space-y-2">
                <Label htmlFor="station_id" className="flex items-center gap-2 dark:text-gray-300">
                  Station ID <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="station_id"
                  name="station_id"
                  type="number"
                  value={formData.station_id}
                  onChange={handleChange}
                  placeholder="Enter station ID"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.station_id ? "border-red-500" : ""}`}
                  required
                />
                {validationErrors.station_id && (
                  <p className="text-xs text-red-500">{validationErrors.station_id}</p>
                )}
              </div>

              {/* Phone - Required now */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2 dark:text-gray-300">
                  <Phone size={16} />
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.phone ? "border-red-500" : ""}`}
                  required
                />
                {validationErrors.phone && (
                  <p className="text-xs text-red-500">{validationErrors.phone}</p>
                )}
              </div>

              {/* Status - Required */}
              <div className="space-y-2">
                <Label htmlFor="isActive" className="flex items-center gap-2 dark:text-gray-300">
                  Status <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.isActive}
                  onValueChange={(value) => handleSelectChange("isActive", value)}
                >
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="true">Active</SelectItem>
                    <SelectItem value="false">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Address - Required now */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address" className="flex items-center gap-2 dark:text-gray-300">
                  <MapPin size={16} />
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                  className={`dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder:text-gray-400 ${validationErrors.address ? "border-red-500" : ""}`}
                  required
                />
                {validationErrors.address && (
                  <p className="text-xs text-red-500">{validationErrors.address}</p>
                )}
              </div>
            </div>

            {/* Required Fields Note */}
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <p className="text-sm text-red-700 dark:text-red-300">
                <span className="font-medium">Note:</span> All fields marked with <span className="text-red-500">*</span> are required
              </p>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard/officer")}
                className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={newofficerState.isLoading}
                className="gap-2"
              >
                <Save size={16} />
                {newofficerState.isLoading ? "Creating..." : "Create Officer"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Newofficer;