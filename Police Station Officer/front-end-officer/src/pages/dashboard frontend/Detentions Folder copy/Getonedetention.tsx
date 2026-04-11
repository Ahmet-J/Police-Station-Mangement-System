import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getonedetentionfn, resetgetonedetention } from "@/Redux/slice/dashboard backend/Detention Folder/Getonedetention";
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
  MapPin,
  Baby,
  Home,
  Phone,
  Stethoscope,
  Scale,
  DoorOpen,
  Loader2,
} from "lucide-react";

interface Detention {
  id: number;
  detention_number: string;
  full_name: string;
  mothers_name: string;
  age: number;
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
  case_id: number;
}

const Getonedetention = () => {
  const [retryCount, setRetryCount] = useState(0);
  
  const getonedetentionState = useSelector((state: RootState) => state.getonedetention);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      dispatch(getonedetentionfn(id));
    }
    
    return () => {
      dispatch(resetgetonedetention());
    };
  }, [dispatch, id, retryCount]);

  const detention = getonedetentionState?.data as Detention;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not set";
    try {
      return new Date(dateString).toLocaleDateString();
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

  const getReleaseStatus = (releaseDay?: string) => {
    if (!releaseDay) return <Badge variant="destructive">In Custody</Badge>;
    return <Badge variant="secondary">Released</Badge>;
  };

  if (getonedetentionState.isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 className="w-12 h-12 animate-spin text-primary dark:text-gray-400" />
      </div>
    );
  }

  if (getonedetentionState.isError || !detention?.id) {
    return (
      <div className="flex items-center justify-center h-[50vh] p-6">
        <Card className="w-full max-w-md dark:bg-gray-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-red-400 dark:text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Detention Record Not Found</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                {getonedetentionState.message || "The detention record doesn't exist."}
              </p>
              
              <div className="flex gap-2 mt-4 justify-center">
                <Button
                  onClick={() => navigate("/dashboard/detention")}
                  variant="outline"
                  className="dark:border-gray-600 dark:text-gray-300"
                >
                  Back to Detentions
                </Button>
                <Button
                  onClick={() => setRetryCount(prev => prev + 1)}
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/detention")} className="dark:hover:bg-gray-800">
            <ArrowLeft size={20} className="dark:text-gray-400" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Detention Record Details</h1>
            <p className="text-gray-500 dark:text-gray-400">#{detention.detention_number}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate(`/dashboard/detention/update/${detention.id}`)} className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            <Edit size={16} className="mr-2" /> Edit
          </Button>
          <Button variant="destructive" onClick={() => navigate("/dashboard/detention")}>
            <Trash2 size={16} className="mr-2" /> Delete
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Card */}
        <Card className="md:col-span-2 dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="dark:text-gray-200">Detention Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                <p className="font-medium dark:text-gray-200">{detention.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Mother's Name</p>
                <p className="font-medium dark:text-gray-200">{detention.mothers_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Age / Gender</p>
                <p className="font-medium dark:text-gray-200">{detention.age} • {getGenderBadge(detention.gender)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Case ID</p>
                <p className="font-medium dark:text-gray-200">#{detention.case_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Detention Reason</p>
                <p className="font-medium dark:text-gray-200">{detention.detention_reason}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Location / Cell</p>
                <p className="font-medium dark:text-gray-200">{detention.detention_location} • {detention.cell_number || "No cell"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Arrested</p>
                <p className="font-medium dark:text-gray-200">{formatDate(detention.arrested_day)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                <p className="font-medium">{getReleaseStatus(detention.release_day)}</p>
              </div>
            </div>
            
            {detention.description && (
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">{detention.description}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {detention.address && (
            <Card className="dark:bg-gray-800">
              <CardHeader>
                <CardTitle className="text-sm dark:text-gray-300">Address</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm flex items-center gap-2 dark:text-gray-300">
                  <Home size={14} /> {detention.address}
                </p>
              </CardContent>
            </Card>
          )}

          {(detention.medical_condition || detention.lawyer_name) && (
            <Card className="dark:bg-gray-800">
              <CardHeader>
                <CardTitle className="text-sm dark:text-gray-300">Medical & Legal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {detention.medical_condition && (
                  <p className="text-sm flex items-center gap-2 dark:text-gray-300">
                    <Stethoscope size={14} /> {detention.medical_condition}
                  </p>
                )}
                {detention.lawyer_name && (
                  <p className="text-sm flex items-center gap-2 dark:text-gray-300">
                    <Scale size={14} /> {detention.lawyer_name}
                  </p>
                )}
                {detention.lawyer_contact && (
                  <p className="text-sm flex items-center gap-2 dark:text-gray-300">
                    <Phone size={14} /> {detention.lawyer_contact}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Getonedetention;