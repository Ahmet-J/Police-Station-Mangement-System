import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getonecrimefn } from "@/Redux/slice/dashboard backend/Crime folder/Getonecrime";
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
  AlertCircle,
  Calendar,
  Edit,
  Trash2,
  User,
  Hash,
  FileText,
  UserCircle,
  Briefcase,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

// Define interface for crime data
interface Crime {
  id: number;
  crime_type: string;
  description: string;
  crime_date: string;
  reported_at: string;
  full_name: string;
  age: number;
  gender: string;
  is_deleted: boolean;
  case_id: number;
  reporting_id: number;
  officer_id: number;
  createdAt: string;
  updatedAt: string;
}

const Getonecrime = () => {
  const [debugInfo, setDebugInfo] = useState<string>("");
  
  const getonecrimeState = useSelector((state: RootState) => state.getonecrime);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      dispatch(getonecrimefn(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (getonecrimeState.isError) {
      setDebugInfo(`Error: ${getonecrimeState.message}`);
    }
  }, [getonecrimeState]);

  const getCrimeData = (): Crime | null => {
    const data = getonecrimeState?.data;
    if (!data) return null;
    if (Array.isArray(data) && data.length > 0) {
      return data[0] as Crime;
    }
    if (!Array.isArray(data) && data && typeof data === 'object' && 'id' in data) {
      return data as Crime;
    }
    return null;
  };

  const crime = getCrimeData();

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

  const getGenderBadge = (gender?: string) => {
    const genderLower = (gender || "").toLowerCase();
    if (genderLower === "male") {
      return <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/30 dark:text-blue-300">Male</Badge>;
    } else if (genderLower === "female") {
      return <Badge variant="outline" className="bg-pink-50 dark:bg-pink-900/30 dark:text-pink-300">Female</Badge>;
    } else {
      return <Badge variant="outline" className="dark:text-gray-300">{gender || "Not specified"}</Badge>;
    }
  };

  if (getonecrimeState.isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading crime details...</p>
        </div>
      </div>
    );
  }

  if (getonecrimeState.isError || !crime) {
    return (
      <div className="flex items-center justify-center h-[50vh] p-6">
        <Card className="w-full max-w-md dark:bg-gray-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Crime Record Not Found</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                The crime record you're looking for doesn't exist or has been removed.
              </p>
              
              <div className="flex gap-2 mt-4 justify-center">
                <Button
                  onClick={() => navigate("/dashboard/crime")}
                  variant="outline"
                  className="dark:border-gray-600 dark:text-gray-300"
                >
                  Back to Crimes
                </Button>
                <Button
                  onClick={() => dispatch(getonecrimefn(id))}
                  variant="default"
                >
                  Retry
                </Button>
              </div>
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
            onClick={() => navigate("/dashboard/crime")}
            className="dark:hover:bg-gray-800"
          >
            <ArrowLeft size={20} className="dark:text-gray-400" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Crime Record Details</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Complete information about this crime record</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(`/dashboard/crime/update/${crime.id}`)}
            className="gap-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Edit size={16} />
            Edit
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Crime Information Card */}
        <Card className="md:col-span-2 dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-gray-200">
              <AlertCircle className="w-5 h-5" />
              Crime Information
            </CardTitle>
            <CardDescription className="dark:text-gray-400">
              Basic details and crime metadata
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Crime Header */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Hash className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Crime ID</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-200">#{crime.id}</p>
                </div>
              </div>
              {crime.is_deleted ? (
                <Badge variant="destructive">Deleted</Badge>
              ) : (
                <Badge className="bg-green-500">Active</Badge>
              )}
            </div>

            {/* Crime Type */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <AlertCircle size={14} className="text-gray-400 dark:text-gray-500" />
                Crime Type
              </label>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg capitalize">
                {crime.crime_type || "Not specified"}
              </p>
            </div>

            {/* Description */}
            {crime.description && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <FileText size={14} className="text-gray-400 dark:text-gray-500" />
                  Description
                </label>
                <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg whitespace-pre-wrap">
                  {crime.description}
                </p>
              </div>
            )}

            {/* Person Information */}
            <div className="space-y-4">
              <h3 className="font-medium text-gray-900 dark:text-gray-200 flex items-center gap-2">
                <UserCircle size={16} />
                Person Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</label>
                  <p className="text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                    {crime.full_name || "N/A"}
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Age</label>
                  <p className="text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                    {crime.age || "N/A"}
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Gender</label>
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                    {getGenderBadge(crime.gender)}
                  </div>
                </div>
              </div>
            </div>

            {/* Related IDs */}
            <div className="space-y-4">
              <h3 className="font-medium text-gray-900 dark:text-gray-200 flex items-center gap-2">
                <Briefcase size={16} />
                Related Records
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Case ID</label>
                  <p className={`${crime.case_id ? "text-gray-900 dark:text-gray-200" : "text-gray-400 dark:text-gray-500"} bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg`}>
                    {crime.case_id ? `#${crime.case_id}` : "Not assigned"}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Reporting ID</label>
                  <p className={`${crime.reporting_id ? "text-gray-900 dark:text-gray-200" : "text-gray-400 dark:text-gray-500"} bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg`}>
                    {crime.reporting_id ? `#${crime.reporting_id}` : "Not assigned"}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Officer ID</label>
                  <p className={`${crime.officer_id ? "text-gray-900 dark:text-gray-200" : "text-gray-400 dark:text-gray-500"} bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg`}>
                    {crime.officer_id ? `#${crime.officer_id}` : "Not assigned"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Dates Card */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2 dark:text-gray-300">
                <Calendar size={16} />
                Important Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> Crime Date
                </p>
                <p className="text-sm font-medium dark:text-gray-200">{formatDate(crime.crime_date)}</p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> Reported At
                </p>
                <p className="text-sm font-medium dark:text-gray-200">{formatDate(crime.reported_at)}</p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> Created
                </p>
                <p className="text-sm font-medium dark:text-gray-200">{formatDate(crime.createdAt)}</p>
              </div>
              
              {crime.updatedAt && crime.updatedAt !== crime.createdAt && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Clock size={12} /> Last Updated
                  </p>
                  <p className="text-sm font-medium dark:text-gray-200">{formatDate(crime.updatedAt)}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Status Card */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium dark:text-gray-300">Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Record Status</span>
                {crime.is_deleted ? (
                  <Badge variant="destructive">Deleted</Badge>
                ) : (
                  <Badge className="bg-green-500">Active</Badge>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Soft Delete</span>
                {crime.is_deleted ? (
                  <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                    <XCircle size={14} /> Yes
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                    <CheckCircle size={14} /> No
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium dark:text-gray-300">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start gap-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                onClick={() => navigate("/dashboard/crime")}
              >
                <AlertCircle size={16} />
                View All Crimes
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                onClick={() => navigate(`/dashboard/case/getone/${crime.case_id}`)}
                disabled={!crime.case_id}
              >
                <Briefcase size={16} />
                View Related Case
              </Button>
            </CardContent>
          </Card>

          {/* Metadata Card */}
          <Card className="dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-sm font-medium dark:text-gray-300">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Crime ID</span>
                <span className="font-medium dark:text-gray-300">#{crime.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Case</span>
                <span className={crime.case_id ? "font-medium dark:text-gray-300" : "text-gray-400 dark:text-gray-500"}>
                  {crime.case_id ? `#${crime.case_id}` : "None"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Officer</span>
                <span className={crime.officer_id ? "font-medium dark:text-gray-300" : "text-gray-400 dark:text-gray-500"}>
                  {crime.officer_id ? `#${crime.officer_id}` : "None"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Reporting</span>
                <span className={crime.reporting_id ? "font-medium dark:text-gray-300" : "text-gray-400 dark:text-gray-500"}>
                  {crime.reporting_id ? `#${crime.reporting_id}` : "None"}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Getonecrime;