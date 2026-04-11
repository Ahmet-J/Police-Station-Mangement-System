import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { trashreportfn } from "@/Redux/slice/dashboard backend/Report folder/trashreport";
import { restorereportfn, resetupdatereportState } from "@/Redux/slice/dashboard backend/Report folder/restorereport";
import { getonereportfn } from "@/Redux/slice/dashboard backend/Report folder/getonereport";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  MoreHorizontal,
  RefreshCw,
  Trash2,
  Archive,
  Eye,
  FileText,
  User,
  Briefcase,
  ArrowLeft,
  Loader2,
  RotateCcw,
  X,
  AlertCircle,
  Calendar,
} from "lucide-react";

// Import View Popup
import ViewReportPopup from "../../popout folder/ViewReportPopup";

interface TrashReport {
  id: number;
  report_number: string;
  title: string;
  full_name: string;
  case_id: number;
  report_type?: string;
  reporter_type?: string;
  deletedAt?: string;
}

const TrashReport = () => {
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showPermanentDeleteDialog, setShowPermanentDeleteDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TrashReport | null>(null);
  
  const trashreportState = useSelector((state: RootState) => (state as any).trashreport);
  const restorereportState = useSelector((state: RootState) => (state as any).restorereport);
  const getonereportState = useSelector((state: RootState) => (state as any).getonereport);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(trashreportfn());
  }, [dispatch]);

  const handleRestoreClick = (item: TrashReport) => {
    setSelectedItem(item);
    setShowRestoreDialog(true);
  };

  const confirmRestore = () => {
    if (selectedItem?.id) {
      setRestoringId(selectedItem.id);
      dispatch(restorereportfn(selectedItem.id));
    }
  };

  const handlePermanentDeleteClick = (item: TrashReport) => {
    setSelectedItem(item);
    setShowPermanentDeleteDialog(true);
  };

  const confirmPermanentDelete = () => {
    if (selectedItem?.id) {
      toast.success(`Report "${selectedItem.report_number}" permanently deleted`);
      setShowPermanentDeleteDialog(false);
      setSelectedItem(null);
      dispatch(trashreportfn());
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonereportfn(id.toString()));
    setShowViewPopup(true);
  };

  useEffect(() => {
    if (getonereportState?.data && getonereportState?.isSuccess) {
      setSelectedItem(getonereportState.data);
    }
  }, [getonereportState?.data, getonereportState?.isSuccess]);

  useEffect(() => {
    if (restorereportState?.isLoading) {
      toast.loading("Restoring report...", { id: "restore" });
    }
    if (restorereportState?.isSuccess) {
      toast.success("Report restored successfully", { id: "restore" });
      setShowRestoreDialog(false);
      setSelectedItem(null);
      setRestoringId(null);
      dispatch(trashreportfn());
      dispatch(resetupdatereportState());
    }
    if (restorereportState?.isError) {
      toast.error(restorereportState.message || "Error restoring report", { id: "restore" });
      setRestoringId(null);
      dispatch(resetupdatereportState());
    }
  }, [restorereportState, dispatch]);

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const items = trashreportState?.data as TrashReport[] || [];

  if (trashreportState?.isLoading && items.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600 dark:text-amber-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-700 rounded p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/dashboard/report")}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Archive className="w-8 h-8" />
                Report Recycle Bin
              </h1>
              <p className="text-amber-100 mt-1">
                Restore or permanently delete deleted reports
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => dispatch(trashreportfn())}
            className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            disabled={trashreportState?.isLoading}
          >
            <RefreshCw size={16} className={trashreportState?.isLoading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Card */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Archive className="w-6 h-6" />
              </div>
              <div>
                <p className="text-amber-100">Deleted Reports</p>
                <p className="text-3xl font-bold">{items.length}</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white border-0 text-sm">
              In Recycle Bin
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Error State */}
      {trashreportState?.isError && (
        <Card className="border-0 shadow-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
              <p>Error loading trash: {trashreportState?.message}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Deleted Reports Table */}
      {!trashreportState?.isLoading && !trashreportState?.isError && (
        <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
            <CardTitle className="text-xl text-gray-800 dark:text-gray-200">Deleted Reports ({items.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <Archive className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Recycle Bin is Empty</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  No deleted reports found
                </p>
                <Button
                  variant="outline"
                  onClick={() => navigate("/dashboard/report")}
                  className="mt-4 border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Back to Reports
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                    <TableRow className="dark:border-gray-700">
                      <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Report #</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Title</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Case ID</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Deleted Date</TableHead>
                      <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item: TrashReport, index: number) => (
                      <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                        <TableCell className="font-medium text-gray-500 dark:text-gray-400">
                          #{item.id}
                        </TableCell>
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
                          {item.deletedAt ? (
                            <div className="flex items-center gap-1 dark:text-gray-400">
                              <Calendar className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                              <span className="text-sm">
                                {formatDate(item.deletedAt)}
                              </span>
                            </div>
                          ) : (
                            <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-700 dark:text-gray-300">Unknown</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                className="h-8 w-8 p-0 hover:bg-amber-50 dark:hover:bg-gray-700"
                                disabled={restoringId === item.id}
                              >
                                {restoringId === item.id ? (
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
                                onClick={() => handleRestoreClick(item)}
                                className="gap-2 cursor-pointer text-green-600 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/30"
                              >
                                <RotateCcw size={14} /> Restore
                              </DropdownMenuItem>
                              <DropdownMenuSeparator className="dark:bg-gray-700" />
                              <DropdownMenuItem
                                onClick={() => handlePermanentDeleteClick(item)}
                                className="gap-2 cursor-pointer text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
                              >
                                <Trash2 size={14} /> Delete Permanently
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Restore Confirmation Dialog */}
      <Dialog open={showRestoreDialog} onOpenChange={setShowRestoreDialog}>
         <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300 dark:bg-gray-800 rounded">
          <DialogHeader className="bg-gradient-to-r from-green-600 to-emerald-700 -mx-6 -mt-6 px-6 py-4 rounded">
            <DialogTitle className="flex items-center gap-2 text-xl text-white">
              <RotateCcw className="w-6 h-6" />
              Restore Report
            </DialogTitle>
            <DialogDescription className="text-green-100">
              Restore this report to active list
            </DialogDescription>
         
          </DialogHeader>

          <div className="p-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg p-4 border border-green-200 dark:border-green-800 mb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-green-700 dark:text-green-300">
                  <p className="font-medium mb-1">You are about to restore:</p>
                  <p className="font-mono bg-white dark:bg-gray-700 p-2 rounded border border-green-200 dark:border-green-800">
                    {selectedItem?.report_number} - {selectedItem?.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                    Case: #{selectedItem?.case_id} | Reporter: {selectedItem?.full_name}
                  </p>
                  <p className="mt-2 text-xs text-green-600 dark:text-green-400">
                    This will move it back to active reports.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 border-t dark:border-gray-700 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowRestoreDialog(false)}
              disabled={restorereportState?.isLoading}
              className="border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={confirmRestore}
              disabled={restorereportState?.isLoading || !selectedItem}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white gap-2 min-w-[100px]"
            >
              {restorereportState?.isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Restoring...
                </>
              ) : (
                <>
                  <RotateCcw size={16} />
                  Restore
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

     

      {/* View Report Popup */}
      {showViewPopup && (
        <ViewReportPopup
          open={showViewPopup}
          onClose={() => {
            setShowViewPopup(false);
            setSelectedItem(null);
          }}
          reportData={selectedItem}
          isLoading={getonereportState?.isLoading}
          onEdit={() => {
            setShowViewPopup(false);
            if (selectedItem) {
              navigate(`/dashboard/report/update/${selectedItem.id}`);
            }
          }}
          onDelete={() => {
            setShowViewPopup(false);
            if (selectedItem) {
              handlePermanentDeleteClick(selectedItem);
            }
          }}
        />
      )}

      {/* Info Card */}
      <Card className="border-0 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border border-blue-200 dark:border-blue-800 rounded">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Archive className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <p className="font-medium text-blue-800 dark:text-blue-300">About Recycle Bin</p>
              <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                Reports in recycle bin are soft-deleted and can be restored. 
                Permanently deleting will remove them from the database completely.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TrashReport;