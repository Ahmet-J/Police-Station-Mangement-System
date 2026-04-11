import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { trashcasefn } from "@/Redux/slice/dashboard backend/case folder/Trashcase";
import { retorecasefn, resetupdatecasesState } from "@/Redux/slice/dashboard backend/case folder/restorecase";
import { getonecasefn, resetgetonecaseState } from "@/Redux/slice/dashboard backend/case folder/getonecase";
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
  Briefcase,
  User,
  Calendar,
  ArrowLeft,
  Eye,
  AlertCircle,
  Loader2,
  RotateCcw,
  X,
} from "lucide-react";

// Import Popup Components
import ViewCasePopup from "../../popout folder/ViewCasePopup";
import UpdateCasePopup from "../../popout folder/UpdateCasePopup";

interface TrashCaseData {
  id?: number;
  full_name?: string;
  case_number?: string;
  title?: string;
  crime_type?: string;
  status?: string;
  location?: string;
  deletedAt?: string;
  createdAt?: string;
  [key: string]: any;
}

const Trashcase = () => {
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [showPermanentDeleteDialog, setShowPermanentDeleteDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TrashCaseData | null>(null);
  
  const trashcaseState = useSelector((state: RootState) => state.trashcase);
  const restorecaseState = useSelector((state: RootState) => state.restorecase);
  const getonecaseState = useSelector((state: RootState) => state.getonecase);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const toastId = "restore case";

  useEffect(() => {
    dispatch(trashcasefn());
  }, [dispatch]);

  const handleRestoreClick = (item: TrashCaseData) => {
    setSelectedItem(item);
    setShowRestoreDialog(true);
  };

  const confirmRestore = () => {
    if (selectedItem?.id) {
      setRestoringId(selectedItem.id);
      dispatch(retorecasefn(selectedItem.id));
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonecasefn(id.toString()));
    setShowViewPopup(true);
  };

  const handlePermanentDeleteClick = (item: TrashCaseData) => {
    setSelectedItem(item);
    setShowPermanentDeleteDialog(true);
  };

  const confirmPermanentDelete = () => {
    if (selectedItem?.id) {
      toast.success(`Case #${selectedItem.case_number} permanently deleted`);
      setShowPermanentDeleteDialog(false);
      setSelectedItem(null);
      dispatch(trashcasefn());
    }
  };

  const handleEditFromView = () => {
    setShowViewPopup(false);
    setShowUpdatePopup(true);
  };

  const handleUpdateSuccess = () => {
    dispatch(trashcasefn()); // Refresh trash list
    toast.success("Case updated successfully");
  };

  useEffect(() => {
    if (getonecaseState.data && getonecaseState.isSuccess) {
      setSelectedItem(getonecaseState.data);
    }
  }, [getonecaseState.data, getonecaseState.isSuccess]);

  useEffect(() => {
    if (restorecaseState.isLoading) {
      toast.loading("Restoring case...", { id: toastId });
    }
    if (restorecaseState.isSuccess) {
      toast.success("Case restored successfully", { id: toastId });
      setShowRestoreDialog(false);
      setSelectedItem(null);
      setRestoringId(null);
      dispatch(trashcasefn());
      dispatch(resetupdatecasesState());
    }
    if (restorecaseState.isError) {
      toast.error(restorecaseState.message || "Error restoring case", { id: toastId });
      setRestoringId(null);
    }
    dispatch(resetupdatecasesState());
  }, [restorecaseState, dispatch]);

  const trashData = trashcaseState?.data as unknown as TrashCaseData[] || [];

  const getStatusBadge = (status?: string) => {
    const statusLower = (status || "").toLowerCase().trim();
    
    if (statusLower === "open" || statusLower === "active") {
      return <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>;
    } else if (statusLower === "closed" || statusLower === "completed") {
      return <Badge className="bg-gradient-to-r from-gray-500 to-gray-600 text-white border-0">Closed</Badge>;
    } else {
      return <Badge variant="outline">{status || "Unknown"}</Badge>;
    }
  };

  if (trashcaseState.isLoading && !trashData.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-700 rounded p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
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
                <Archive className="w-8 h-8" />
                Recycle Bin
              </h1>
              <p className="text-amber-100 mt-1">
                Restore or permanently delete deleted cases
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => dispatch(trashcasefn())}
            className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            disabled={trashcaseState.isLoading}
          >
            <RefreshCw size={16} className={trashcaseState.isLoading ? "animate-spin" : ""} />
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
                <p className="text-amber-100">Deleted Cases</p>
                <p className="text-3xl font-bold">{trashData.length}</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white border-0 text-sm">
              In Recycle Bin
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Deleted Cases Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="text-xl text-gray-800 dark:text-gray-200">
            Deleted Cases ({trashData.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {trashData.length === 0 ? (
            <div className="text-center py-16">
              <Archive className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Recycle Bin is Empty</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                No deleted cases found
              </p>
              <Button
                variant="outline"
                onClick={() => navigate("/dashboard/case")}
                className="mt-4 border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Back to Cases
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                  <TableRow className="dark:border-gray-700">
                    <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Case Number</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Title</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Crime Type</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Status</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Deleted Date</TableHead>
                    <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trashData.map((item: TrashCaseData, index: number) => (
                    <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                      <TableCell className="font-medium text-gray-500 dark:text-gray-400">
                        #{item.id}
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-sm bg-amber-50 dark:bg-amber-900/30 px-2 py-1 rounded text-amber-700 dark:text-amber-300">
                          {item.case_number || "N/A"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Briefcase size={14} className="text-gray-400 dark:text-gray-500" />
                          <span className="font-medium truncate max-w-[150px] dark:text-gray-300">
                            {item.title || "Untitled"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 dark:text-gray-300">
                          <User size={14} className="text-gray-400 dark:text-gray-500" />
                          {item.full_name || "N/A"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800">
                          {item.crime_type || "N/A"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(item.status)}
                      </TableCell>
                      <TableCell>
                        {item.deletedAt ? (
                          <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                            <Calendar size={12} className="text-gray-400 dark:text-gray-500" />
                            {new Date(item.deletedAt).toLocaleDateString()}
                          </span>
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
                              onClick={() => handleViewDetails(item.id!)}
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

      {/* Restore Confirmation Dialog */}
      <Dialog open={showRestoreDialog} onOpenChange={setShowRestoreDialog}>
        <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300 dark:bg-gray-800 rounded">
          <DialogHeader className="bg-gradient-to-r from-green-600 to-emerald-700 -mx-6 -mt-6 px-6 py-4 rounded">
            <DialogTitle className="flex items-center gap-2 text-xl text-white">
              <RotateCcw className="w-6 h-6" />
              Restore Case
            </DialogTitle>
            <DialogDescription className="text-green-100">
              Restore this case to active list
            </DialogDescription>
          
          </DialogHeader>

          <div className="p-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded p-4 border border-green-200 dark:border-green-800 mb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-green-700 dark:text-green-300">
                  <p className="font-medium mb-1">You are about to restore:</p>
                  <p className="font-mono bg-white dark:bg-gray-700 p-2 rounded border border-green-200 dark:border-green-800">
                    {selectedItem?.case_number} - {selectedItem?.title}
                  </p>
                  <p className="mt-2 text-xs text-green-600 dark:text-green-400">
                    This will move it back to active cases.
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
              disabled={restorecaseState.isLoading}
              className="border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={confirmRestore}
              disabled={restorecaseState.isLoading || !selectedItem}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white gap-2 min-w-[100px]"
            >
              {restorecaseState.isLoading ? (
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

     

      {/* View Case Popup */}
      <ViewCasePopup
        open={showViewPopup}
        onClose={() => {
          setShowViewPopup(false);
          setSelectedItem(null);
          dispatch(resetgetonecaseState());
        }}
        caseData={selectedItem}
        isLoading={getonecaseState.isLoading}
        onEdit={handleEditFromView}
        onDelete={() => {
          setShowViewPopup(false);
          if (selectedItem) {
            handlePermanentDeleteClick(selectedItem);
          }
        }}
      />

      {/* Update Case Popup */}
      <UpdateCasePopup
        open={showUpdatePopup}
        onClose={() => {
          setShowUpdatePopup(false);
          setSelectedItem(null);
        }}
        caseData={selectedItem}
        onSuccess={handleUpdateSuccess}
      />

      {/* Info Card */}
      <Card className="border-0 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border border-blue-200 dark:border-blue-800 rounded">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Archive className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <p className="font-medium text-blue-800 dark:text-blue-300">About Recycle Bin</p>
              <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                Cases in recycle bin are soft-deleted and can be restored. 
                Permanently deleting will remove them from the database completely.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Trashcase;