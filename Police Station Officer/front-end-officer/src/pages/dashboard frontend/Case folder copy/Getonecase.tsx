import { useEffect } from "react";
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
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  Edit,
  Trash2,
  User,
  Phone,
  MapPin,
  Tag,
  FileText,
  AlertCircle,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Hash,
  UserCircle,
  Home,
  CalendarClock,
} from "lucide-react";

// Define interface for case data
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

const Getonecase = () => {
  const getonecaseState = useSelector((state: RootState) => state.getonecase);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      dispatch(getonecasefn(id));
    }
  }, [dispatch, id]);

  const caseData = getonecaseState?.data as unknown as CaseData;

  // Helper function to get status badge
  const getStatusBadge = (status?: string) => {
    const statusLower = (status || "").toLowerCase().trim();
    
    if (statusLower === "open" || statusLower === "active") {
      return <Badge className="bg-blue-500">Active</Badge>;
    } else if (statusLower === "closed" || statusLower === "completed") {
      return <Badge className="bg-green-500">Closed</Badge>;
    } else if (statusLower === "pending" || statusLower === "cs" || statusLower === "av a") {
      return <Badge variant="destructive">Pending</Badge>;
    } else {
      return <Badge variant="outline">{status || "Unknown"}</Badge>;
    }
  };

  // Helper function to format date
  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not set";
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return "Invalid date";
    }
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

  if (!caseData) {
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
      {/* Header with navigation */}
      <div className="flex items-center justify-between">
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Case Details</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Complete information about this case</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(`/dashboard/case/update/${caseData.id}`)}
            className="gap-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Edit size={16} />
            Edit
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Case Information Card */}
        <Card className="md:col-span-2 dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-gray-200">
              <Briefcase className="w-5 h-5" />
              Case Information
            </CardTitle>
            <CardDescription className="dark:text-gray-400">
              Basic details and case metadata
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Case Header */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Hash className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Case Number</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-200">{caseData.case_number || "N/A"}</p>
                </div>
              </div>
              {getStatusBadge(caseData.status)}
            </div>

            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Tag size={14} className="text-gray-400 dark:text-gray-500" />
                Case Title
              </label>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                {caseData.title || "Untitled"}
              </p>
            </div>

            {/* Description */}
            {caseData.description && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <FileText size={14} className="text-gray-400 dark:text-gray-500" />
                  Description
                </label>
                <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg whitespace-pre-wrap">
                  {caseData.description}
                </p>
              </div>
            )}

            {/* Crime Type and Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Crime Type</label>
                <p className="text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                  {caseData.crime_type || "Not specified"}
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Reporter Type</label>
                <p className="text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                  {caseData.reporter_type || "Not specified"}
                </p>
              </div>
            </div>

            {/* Evidence */}
            {caseData.evidence && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <Eye size={14} className="text-gray-400 dark:text-gray-500" />
                  Evidence
                </label>
                <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                  {caseData.evidence}
                </p>
              </div>
            )}

            {/* Notes */}
            {caseData.notes && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <FileText size={14} className="text-gray-400 dark:text-gray-500" />
                  Notes
                </label>
                <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                  {caseData.notes}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Person Information */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2 dark:text-gray-300">
                <UserCircle size={16} />
                Person Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Full Name</p>
                <p className="font-medium dark:text-gray-200">{caseData.full_name || "N/A"}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Age</p>
                  <p className="font-medium dark:text-gray-200">{caseData.age || "N/A"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Gender</p>
                  <p className="font-medium capitalize dark:text-gray-200">{caseData.gender || "N/A"}</p>
                </div>
              </div>
              {caseData.phone && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Phone size={12} /> Phone
                  </p>
                  <p className="font-medium dark:text-gray-200">{caseData.phone}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Location Information */}
          {(caseData.address || caseData.location) && (
            <Card className="dark:bg-gray-800">
              <CardHeader>
                <CardTitle className="text-sm font-medium flex items-center gap-2 dark:text-gray-300">
                  <MapPin size={16} />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {caseData.address && (
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Address</p>
                    <p className="text-sm dark:text-gray-300">{caseData.address}</p>
                  </div>
                )}
                {caseData.location && (
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                    <p className="text-sm dark:text-gray-300">{caseData.location}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Witness Information */}
          {caseData.eyewitness && (
            <Card className="dark:bg-gray-800">
              <CardHeader>
                <CardTitle className="text-sm font-medium flex items-center gap-2 dark:text-gray-300">
                  <Eye size={16} />
                  Eyewitness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm dark:text-gray-300">{caseData.eyewitness}</p>
              </CardContent>
            </Card>
          )}

          {/* Dates Card */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2 dark:text-gray-300">
                <Calendar size={16} />
                Important Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {caseData.opened_at && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Clock size={12} /> Opened
                  </p>
                  <p className="text-sm dark:text-gray-300">{formatDate(caseData.opened_at)}</p>
                </div>
              )}
              {caseData.closed_at && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <CheckCircle size={12} /> Closed
                  </p>
                  <p className="text-sm dark:text-gray-300">{formatDate(caseData.closed_at)}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <CalendarClock size={12} /> Created
                </p>
                <p className="text-sm dark:text-gray-300">{formatDate(caseData.createdAt)}</p>
              </div>
            </CardContent>
          </Card>

          {/* Assigned Officer */}
          {caseData.officer_id && (
            <Card className="dark:bg-gray-800">
              <CardHeader>
                <CardTitle className="text-sm font-medium flex items-center gap-2 dark:text-gray-300">
                  <User size={16} />
                  Assigned Officer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm dark:text-gray-300">Officer ID: {caseData.officer_id}</p>
              </CardContent>
            </Card>
          )}

          {/* Metadata Card */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium dark:text-gray-300">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Case ID</span>
                <span className="font-medium dark:text-gray-300">#{caseData.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Department</span>
                <span className="font-medium dark:text-gray-300">{caseData.department_id || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Officer</span>
                <span className="font-medium dark:text-gray-300">{caseData.officer_id || 'N/A'}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Getonecase;