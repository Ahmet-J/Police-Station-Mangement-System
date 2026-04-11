import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getonereportfn } from "@/Redux/slice/dashboard backend/Report folder/getonereport";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Edit,
  Trash2,
  FileText,
  User,
  Briefcase,
  Hash,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface Report {
  id: number;
  report_number: string;
  title: string;
  details: string;
  report_type: string;
  full_name: string;
  reporter_type: string;
  case_id: number;
}

const Getonereport = () => {
  const getonereportState = useSelector((state: RootState) => state.getonereport);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      dispatch(getonereportfn(id));
    }
  }, [dispatch, id]);

  const report = getonereportState?.data as Report;

  const getReportTypeBadge = (type?: string) => {
    const t = type?.toLowerCase();
    if (t === "incident") return <Badge className="bg-red-500">Incident</Badge>;
    if (t === "investigation") return <Badge className="bg-blue-500">Investigation</Badge>;
    if (t === "daily") return <Badge className="bg-green-500">Daily</Badge>;
    if (t === "monthly") return <Badge className="bg-purple-500">Monthly</Badge>;
    return <Badge variant="outline" className="dark:text-gray-300">{type || "N/A"}</Badge>;
  };

  const getReporterTypeBadge = (type?: string) => {
    const t = type?.toLowerCase();
    if (t === "officer") return <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/30 dark:text-blue-300">Officer</Badge>;
    if (t === "civilian") return <Badge variant="outline" className="bg-green-50 dark:bg-green-900/30 dark:text-green-300">Civilian</Badge>;
    if (t === "witness") return <Badge variant="outline" className="bg-yellow-50 dark:bg-yellow-900/30 dark:text-yellow-300">Witness</Badge>;
    return <Badge variant="outline" className="dark:text-gray-300">{type || "N/A"}</Badge>;
  };

  if (getonereportState.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin dark:text-gray-400" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex justify-center items-center h-64 p-6">
        <Card className="dark:bg-gray-800">
          <CardContent className="pt-6 text-center">
            <AlertCircle className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-600" />
            <p className="mt-4 dark:text-gray-300">Report not found</p>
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
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/report")} className="dark:hover:bg-gray-800">
            <ArrowLeft className="dark:text-gray-400" />
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Report Details</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/dashboard/report/update/${report.id}`)} className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            <Edit className="mr-2 h-4 w-4" /> Edit
          </Button>
          <Button variant="destructive">
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </Button>
        </div>
      </div>

      <Card className="dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="dark:text-gray-200">Report Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Report #</p>
              <p className="font-mono text-lg dark:text-gray-200">{report.report_number}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Case ID</p>
              <p className="text-lg dark:text-gray-200">#{report.case_id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Title</p>
              <p className="text-lg font-medium dark:text-gray-200">{report.title}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Report Type</p>
              <p>{getReportTypeBadge(report.report_type)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
              <p className="flex items-center gap-2 dark:text-gray-200">
                <User size={16} /> {report.full_name}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Reporter Type</p>
              <p>{getReporterTypeBadge(report.reporter_type)}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Details</p>
            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg whitespace-pre-wrap dark:text-gray-300">
              {report.details || "No details provided"}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Getonereport;