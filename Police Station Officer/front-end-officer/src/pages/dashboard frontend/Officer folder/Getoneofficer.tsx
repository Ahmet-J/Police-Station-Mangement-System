import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getoneofficerfn } from "@/Redux/slice/Dashboard back/Officer folder/getoneofficer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Badge as BadgeIcon,
  MapPin,
  Calendar,
  Edit,
  Trash2,
  Building2,
  Key,
  Shield,
} from "lucide-react";

// Define interface for officer data
interface OfficerData {
  id?: number;
  full_name?: string;
  email?: string;
  password?: string;
  address?: string;
  rank?: string;
  station_id?: string;
  badgeNumber?: string;
  department_id?: number;
  phone?: string;
  isActive?: any; // Use any to handle different types from API
  createdAt?: string;
  updatedAt?: string;
}

const Getoneofficer = () => {
  const getoneofficerState = useSelector((state: RootState) => state.getoneofficer);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      dispatch(getoneofficerfn(id));
    }
  }, [dispatch, id]);

  const officer = getoneofficerState?.data as OfficerData;

  // Helper function to check if officer is active - FIXED TypeScript error
  const isOfficerActive = (): boolean => {
    if (!officer || officer.isActive === undefined) return false;
    
    // Convert to string and check
    const value = String(officer.isActive).toLowerCase().trim();
    
    // Check for truthy values
    return value === "true" || 
           value === "1" || 
           value === "active" || 
           value === "yes";
  };

  // Get initials for avatar
  const getInitials = (): string => {
    if (!officer?.full_name) return "OF";
    return officer.full_name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Helper function to safely display any value
  const safeDisplay = (value: any): string => {
    if (value === null || value === undefined) return "Not provided";
    return String(value);
  };

  if (getoneofficerState.isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading officer details...</p>
        </div>
      </div>
    );
  }

  if (!officer) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900">Officer Not Found</h3>
              <p className="text-sm text-gray-500 mt-2">
                The officer you're looking for doesn't exist or has been removed.
              </p>
              <Button
                onClick={() => navigate("/dashboard/officer")}
                className="mt-4"
              >
                Back to Officers
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header with navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/dashboard/officer")}
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Officer Details</h1>
            <p className="text-gray-500 mt-1">Complete information about this officer</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(`/dashboard/officer/update/${officer.id}`)}
            className="gap-2"
          >
            <Edit size={16} />
            Edit
          </Button>
         
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Officer Profile Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </CardTitle>
            <CardDescription>
              Basic details and contact information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Header */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-primary text-white text-lg">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{officer.full_name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={isOfficerActive() ? "default" : "secondary"}>
                    {isOfficerActive() ? "Active" : "Inactive"}
                  </Badge>
                  <Badge variant="outline">ID: #{officer.id}</Badge>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <Mail size={14} className="text-gray-400" />
                  Email Address
                </label>
                <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                  {officer.email || "Not provided"}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <Phone size={14} className="text-gray-400" />
                  Phone Number
                </label>
                <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                  {officer.phone || "Not provided"}
                </p>
              </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-4">
              <h3 className="font-medium text-gray-900">Professional Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                    <BadgeIcon size={14} className="text-gray-400" />
                    Badge Number
                  </label>
                  <p className="text-gray-900 font-mono bg-gray-50 p-3 rounded-lg">
                    {officer.badgeNumber || "Not assigned"}
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                    <Shield size={14} className="text-gray-400" />
                    Rank
                  </label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                    {officer.rank ? (
                      <Badge variant="outline" className="capitalize">
                        {officer.rank}
                      </Badge>
                    ) : "Not specified"}
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                    <Building2 size={14} className="text-gray-400" />
                    Department ID
                  </label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                    {officer.department_id || "Not assigned"}
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                    <MapPin size={14} className="text-gray-400" />
                    Station ID
                  </label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                    {officer.station_id || "Not assigned"}
                  </p>
                </div>
              </div>
            </div>

            {/* Address */}
            {officer.address && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <MapPin size={14} className="text-gray-400" />
                  Address
                </label>
                <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                  {officer.address}
                </p>
              </div>
            )}

            {/* Timestamps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              {officer.createdAt && (
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar size={12} />
                    Created
                  </p>
                  <p className="text-sm text-gray-900">
                    {new Date(officer.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              )}
              {officer.updatedAt && officer.updatedAt !== officer.createdAt && (
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar size={12} />
                    Last Updated
                  </p>
                  <p className="text-sm text-gray-900">
                    {new Date(officer.updatedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Cards */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Account Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Current State</span>
                <Badge variant={isOfficerActive() ? "default" : "secondary"}>
                  {isOfficerActive() ? "Active" : "Inactive"}
                </Badge>
              </div>
              {officer.password && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Password</span>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Key size={12} />
                    ••••••••
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start gap-2"
                onClick={() => navigate("/dashboard/officer")}
              >
                <User size={16} />
                View All Officers
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-2"
                onClick={() => navigate("/dashboard/case")}
              >
                View Cases
              </Button>
            </CardContent>
          </Card>

          {/* Metadata Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Officer ID</span>
                <span className="font-medium">#{officer.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Department</span>
                <span className="font-medium">{officer.department_id || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Station</span>
                <span className="font-medium">{officer.station_id || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Raw isActive</span>
                <span className="font-mono text-xs">{safeDisplay(officer.isActive)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Getoneofficer;