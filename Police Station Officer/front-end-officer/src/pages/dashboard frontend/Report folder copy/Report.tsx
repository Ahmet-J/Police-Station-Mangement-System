import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getallreportfn } from "@/Redux/slice/dashboard backend/Report folder/Getallreports";
import { removingreportfn, resetupdateofficerState } from "@/Redux/slice/dashboard backend/Report folder/removereport";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Plus,
  Archive,
  FileText,
  CheckCircle,
  Loader2,
  User,
  Briefcase,
} from "lucide-react";

// Import popup components
import CreateReportPopup from "../../popout folder/ CreateReportPopup";
import UpdateReportPopup from "../../popout folder/UpdateReportPopup";
import ViewReportPopup from "../../popout folder/ViewReportPopup";
import DeleteConfirmationPopup from "../../popout folder/DeleteConfirmationPopup";

interface Report {
  id: number;
  report_number: string;
  title: string;
  details: string;
  report_type: string;
  full_name: string;
  reporter_type: string;
  case_id: number;
  isActive?: boolean;
}

const Report = () => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  const allreportsState = useSelector((state: RootState) => state.getallreports);
  const getonereportState = useSelector((state: RootState) => state.getonereport);
  const removingreportState = useSelector((state: RootState) => state.removereport);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const toastId = "removeReport";

  useEffect(() => {
    dispatch(getallreportfn());
  }, [dispatch]);

  const handleRemove = (id: number) => {
    setReportToDelete(id);
    setShowDeletePopup(true);
  };

  const confirmDelete = () => {
    if (reportToDelete) {
      setIsDeleting(reportToDelete);
      dispatch(removingreportfn(reportToDelete));
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonereportfn(id.toString()));
    setShowViewPopup(true);
  };

  const handleEdit = (report: Report) => {
    setSelectedReport(report);
    setShowUpdatePopup(true);
  };

  useEffect(() => {
    if (getonereportState?.data && getonereportState?.isSuccess) {
      setSelectedReport(getonereportState.data as Report);
    }
  }, [getonereportState?.data, getonereportState?.isSuccess]);

  useEffect(() => {
    if (!showViewPopup && !showUpdatePopup) {
      setSelectedReport(null);
    }
  }, [showViewPopup, showUpdatePopup]);

  useEffect(() => {
    if (removingreportState?.isLoading) {
      toast.loading("Deleting report...", { id: toastId });
    }
    if (removingreportState?.isSuccess) {
      toast.success("Report deleted successfully", { id: toastId });
      setIsDeleting(null);
      setShowDeletePopup(false);
      setReportToDelete(null);
      dispatch(getallreportfn());
      dispatch(resetupdateofficerState());
    }
    if (removingreportState?.isError) {
      toast.error(removingreportState.message || "Error deleting report", { id: toastId });
      setIsDeleting(null);
      dispatch(resetupdateofficerState());
    }
  }, [removingreportState, dispatch]);

  const reports = allreportsState?.data || [];
  const totalReports = reports.length;
  const activeReports = reports.filter((r: any) => r.isActive !== false).length;

  if (allreportsState?.isLoading && reports.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600 dark:text-amber-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-700  p-6 text-white shadow-lg rounded">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <FileText className="w-8 h-8" />
              Reports Management
            </h1>
            <p className="text-amber-100 mt-1">View and manage all reports</p>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowCreatePopup(true)} 
              className="bg-white text-amber-700 hover:bg-amber-50 gap-2 shadow-lg dark:bg-gray-800 dark:text-amber-400 dark:hover:bg-gray-700"
            >
              <Plus size={16} />
              New Report
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard/report/trash")}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            >
              <Archive size={16} />
              Recycle Bin
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100">Total Reports</p>
                <p className="text-3xl font-bold">{totalReports}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <FileText className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Active Reports</p>
                <p className="text-3xl font-bold">{activeReports}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-red-500 to-rose-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Deleted</p>
                <p className="text-3xl font-bold">{totalReports - activeReports}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Trash2 className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="text-xl text-gray-800 dark:text-gray-200">All Reports ({totalReports})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                <TableRow className="dark:border-gray-700">
                  <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Report #</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Title</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Case ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Type</TableHead>
                  <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((item: any, index: number) => (
                  <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                    <TableCell className="font-medium dark:text-gray-300">#{item.id}</TableCell>
                    <TableCell>
                      <span className="font-mono text-sm bg-amber-50 dark:bg-amber-900/30 px-2 py-1 rounded text-amber-700 dark:text-amber-300">
                        {item.report_number}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                        <span className="dark:text-gray-300">{item.title}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 dark:text-gray-300">
                        <User className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                        {item.full_name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                        #{item.case_id}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 capitalize dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800">
                        {item.report_type || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            className="h-8 w-8 p-0 hover:bg-amber-50 dark:hover:bg-gray-700"
                            disabled={isDeleting === item.id}
                          >
                            {isDeleting === item.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                            )}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 dark:bg-gray-800 dark:border-gray-700">
                          <DropdownMenuLabel className="text-xs text-gray-500 dark:text-gray-400">Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={() => handleViewDetails(item.id)}
                            className="gap-2 cursor-pointer hover:bg-purple-50 dark:hover:bg-gray-700 dark:text-gray-300"
                          >
                            <Eye size={14} className="text-purple-600 dark:text-purple-400" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleEdit(item)}
                            className="gap-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700 dark:text-gray-300"
                          >
                            <Pencil size={14} className="text-blue-600 dark:text-blue-400" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="dark:bg-gray-700" />
                          <DropdownMenuItem
                            onClick={() => handleRemove(item.id)}
                            className="gap-2 cursor-pointer text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
                          >
                            <Trash2 size={14} /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                
                {reports.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <FileText className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                      <p>No reports found</p>
                      <Button 
                        variant="outline" 
                        className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        onClick={() => setShowCreatePopup(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" /> Add First Report
                      </Button>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Popups */}
      {showCreatePopup && (
        <CreateReportPopup 
          open={showCreatePopup}
          onClose={() => setShowCreatePopup(false)}
          onSuccess={() => {
            dispatch(getallreportfn());
            setShowCreatePopup(false);
          }}
        />
      )}

      {showUpdatePopup && selectedReport && (
        <UpdateReportPopup
          open={showUpdatePopup}
          onClose={() => setShowUpdatePopup(false)}
          reportData={selectedReport}
          onSuccess={() => {
            dispatch(getallreportfn());
            setShowUpdatePopup(false);
            setSelectedReport(null);
          }}
        />
      )}

      {showViewPopup && (
        <ViewReportPopup
          open={showViewPopup}
          onClose={() => {
            setShowViewPopup(false);
            setSelectedReport(null);
          }}
          reportData={selectedReport}
          isLoading={getonereportState?.isLoading}
          onEdit={() => {
            setShowViewPopup(false);
            if (selectedReport) {
              setShowUpdatePopup(true);
            }
          }}
          onDelete={() => {
            setShowViewPopup(false);
            if (selectedReport) {
              handleRemove(selectedReport.id);
            }
          }}
        />
      )}

      {showDeletePopup && (
        <DeleteConfirmationPopup
          open={showDeletePopup}
          onClose={() => {
            setShowDeletePopup(false);
            setReportToDelete(null);
          }}
          onConfirm={confirmDelete}
          isLoading={removingreportState?.isLoading || false}
          title="Delete Report"
          description="Are you sure you want to delete this report? This action cannot be undone."
          itemName={reports.find((r: any) => r.id === reportToDelete)?.report_number}
        />
      )}
    </div>
  );
};

export default Report;