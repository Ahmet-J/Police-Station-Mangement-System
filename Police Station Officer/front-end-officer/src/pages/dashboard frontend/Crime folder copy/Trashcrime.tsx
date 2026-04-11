import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { trashcrimefn } from "@/Redux/slice/dashboard backend/Crime folder/Trashcrime";
import { retorecrimefn, resetupdatecrimeState } from "@/Redux/slice/dashboard backend/Crime folder/restorecrime";
import { getonecrimefn } from "@/Redux/slice/dashboard backend/Crime folder/Getonecrime";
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
  AlertCircle,
  User,
  Calendar,
  Briefcase,
  UserCircle,
  Clock,
  Loader2,
  RotateCcw,
  X,
  ArrowLeft,
} from "lucide-react";


// Import View Popup
import ViewCrimePopup from "../../popout folder/ ViewCrimePopup";

interface TrashCrime {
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
  deletedAt?: string;
}

const Trashcrime = () => {
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showPermanentDeleteDialog, setShowPermanentDeleteDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TrashCrime | null>(null);
  
  const trashcrimeState = useSelector((state: RootState) => state.trashcrime);
  const restorecrimeState = useSelector((state: RootState) => state.restorecrime);
  const getonecrimeState = useSelector((state: RootState) => state.getonecrime);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const toastId = "restoreCrime";

  useEffect(() => {
    dispatch(trashcrimefn());
  }, [dispatch]);

  const handleRestoreClick = (item: TrashCrime) => {
    setSelectedItem(item);
    setShowRestoreDialog(true);
  };

  const confirmRestore = () => {
    if (selectedItem?.id) {
      setRestoringId(selectedItem.id);
      dispatch(retorecrimefn(selectedItem.id));
    }
  };

  const handlePermanentDeleteClick = (item: TrashCrime) => {
    setSelectedItem(item);
    setShowPermanentDeleteDialog(true);
  };

  const confirmPermanentDelete = () => {
    if (selectedItem?.id) {
      toast.success(`Crime record #${selectedItem.id} permanently deleted (demo)`);
      setShowPermanentDeleteDialog(false);
      setSelectedItem(null);
      dispatch(trashcrimefn());
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonecrimefn(id.toString()));
    setShowViewPopup(true);
  };

  useEffect(() => {
    if (getonecrimeState.data && getonecrimeState.isSuccess) {
      setSelectedItem(getonecrimeState.data);
    }
  }, [getonecrimeState.data, getonecrimeState.isSuccess]);

  useEffect(() => {
    if (restorecrimeState.isLoading) {
      toast.loading("Restoring crime record...", { id: toastId });
    }
    if (restorecrimeState.isSuccess) {
      toast.success("Crime record restored successfully", { id: toastId });
      setShowRestoreDialog(false);
      setSelectedItem(null);
      setRestoringId(null);
      dispatch(trashcrimefn());
      dispatch(resetupdatecrimeState());
    }
    if (restorecrimeState.isError) {
      toast.error(restorecrimeState.message || "Error restoring crime record", { id: toastId });
      setRestoringId(null);
      dispatch(resetupdatecrimeState());
    }
  }, [restorecrimeState, dispatch]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return "Invalid date";
    }
  };

  const getGenderBadge = (gender: string) => {
    const genderLower = (gender || "").toLowerCase();
    if (genderLower === "male") {
      return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">Male</Badge>;
    } else if (genderLower === "female") {
      return <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800">Female</Badge>;
    } else {
      return <Badge variant="outline" className="dark:text-gray-300">{gender || "N/A"}</Badge>;
    }
  };

  const trashData = trashcrimeState?.data as TrashCrime[] || [];

  if (trashcrimeState.isLoading && !trashData.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-red-600 to-pink-700 rounded-xl p-6 text-white shadow-lg rounded-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/dashboard/crime")}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Archive className="w-8 h-8" />
                Crime Recycle Bin
              </h1>
              <p className="text-red-100 mt-1">
                Restore or permanently delete deleted crime records
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => dispatch(trashcrimefn())}
            className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            disabled={trashcrimeState.isLoading}
          >
            <RefreshCw size={16} className={trashcrimeState.isLoading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Card */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-xs">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Archive className="w-6 h-6" />
              </div>
              <div>
                <p className="text-red-100">Deleted Crime Records</p>
                <p className="text-3xl font-bold">{trashData.length}</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white border-0 text-sm">
              In Recycle Bin
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Error State */}
      {trashcrimeState.iserror && !trashcrimeState.isLoading && (
        <Card className="border-0 shadow-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xs">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
              <p>Error loading trash: {trashcrimeState.message}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Deleted Crimes Table */}
      {!trashcrimeState.isLoading && !trashcrimeState.iserror && (
        <Card className="border-0 shadow-xl dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
            <CardTitle className="text-xl text-gray-800 dark:text-gray-200">Deleted Crime Records ({trashData.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {trashData.length === 0 ? (
              <div className="text-center py-16">
                <Archive className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Recycle Bin is Empty</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  No deleted crime records found
                </p>
                <Button
                  variant="outline"
                  onClick={() => navigate("/dashboard/crime")}
                  className="mt-4 border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Back to Crimes
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                    <TableRow className="dark:border-gray-700">
                      <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Crime Type</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Age/Gender</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Case ID</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Crime Date</TableHead>
                      <TableHead className="font-semibold dark:text-gray-300">Deleted Date</TableHead>
                      <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {trashData.map((item: TrashCrime, index: number) => (
                      <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                        <TableCell className="font-medium dark:text-gray-300">#{item.id}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 capitalize dark:bg-red-900/30 dark:text-red-300 dark:border-red-800">
                            {item.crime_type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <UserCircle className="w-4 h-4 text-red-500 dark:text-red-400" />
                            <span className="dark:text-gray-300">{item.full_name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="font-medium dark:text-gray-300">{item.age || "?"}</span>
                            {getGenderBadge(item.gender)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                            #{item.case_id}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm dark:text-gray-400">
                            <Calendar className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                            {formatDate(item.crime_date)}
                          </div>
                        </TableCell>
                        <TableCell>
                          {item.deletedAt ? (
                            <div className="flex items-center gap-1 dark:text-gray-400">
                              <Clock className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                              {formatDate(item.deletedAt)}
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
                                className="h-8 w-8 p-0 hover:bg-red-50 dark:hover:bg-gray-700"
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
              Restore Crime Record
            </DialogTitle>
            <DialogDescription className="text-green-100">
              Restore this crime record to active list
            </DialogDescription>
           
          </DialogHeader>

          <div className="p-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg p-4 border border-green-200 dark:border-green-800 mb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-green-700 dark:text-green-300">
                  <p className="font-medium mb-1">You are about to restore:</p>
                  <p className="font-mono bg-white dark:bg-gray-700 p-2 rounded border border-green-200 dark:border-green-800">
                    {selectedItem?.crime_type} - {selectedItem?.full_name}
                  </p>
                  <p className="mt-2 text-xs text-green-600 dark:text-green-400">
                    This will move it back to active crimes.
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
              disabled={restorecrimeState.isLoading}
              className="border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={confirmRestore}
              disabled={restorecrimeState.isLoading || !selectedItem}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white gap-2 min-w-[100px]"
            >
              {restorecrimeState.isLoading ? (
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

     

      {/* View Crime Popup */}
      <ViewCrimePopup
        open={showViewPopup}
        onClose={() => {
          setShowViewPopup(false);
          setSelectedItem(null);
        }}
        crimeData={selectedItem}
        isLoading={getonecrimeState.isLoading}
        onEdit={() => {
          setShowViewPopup(false);
          if (selectedItem) {
            navigate(`/dashboard/crime/update/${selectedItem.id}`);
          }
        }}
        onDelete={() => {
          setShowViewPopup(false);
          if (selectedItem) {
            handlePermanentDeleteClick(selectedItem);
          }
        }}
      />

      {/* Info Card */}
      <Card className="border-0 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border border-blue-200 dark:border-blue-800 rounded">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Archive className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <p className="font-medium text-blue-800 dark:text-blue-300">About Recycle Bin</p>
              <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                Crime records in recycle bin are soft-deleted and can be restored. 
                Permanently deleting will remove them from the database completely.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Trashcrime;