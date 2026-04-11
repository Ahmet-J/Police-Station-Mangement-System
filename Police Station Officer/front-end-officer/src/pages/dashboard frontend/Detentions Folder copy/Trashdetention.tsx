import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { trashdetentionfn } from "@/Redux/slice/dashboard backend/Detention Folder/trashdetention";
import { restoringdetentionfn, resetrestoringdetention } from "@/Redux/slice/dashboard backend/Detention Folder/restoredetention";
import { getonedetentionfn } from "@/Redux/slice/dashboard backend/Detention Folder/Getonedetention";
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
  UserCircle,
  Clock,
  Baby,
  DoorOpen,
  ArrowLeft,
  Loader2,
  RotateCcw,
  X,
  AlertCircle,
} from "lucide-react";

// Import View Popup
import ViewDetentionPopup from "../../popout folder/ViewDetentionPopup";

interface TrashDetention {
  id: number;
  detention_number: string;
  full_name: string;
  mothers_name: string;
  age: number;
  gender: string;
  cell_number: string;
  case_id: number;
  deletedAt?: string;
}

const Trashdetention = () => {
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showPermanentDeleteDialog, setShowPermanentDeleteDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TrashDetention | null>(null);
  
  const trashdetentionState = useSelector((state: RootState) => state.trashdetention);
  const restoringdetentionState = useSelector((state: RootState) => state.restoredetention);
  const getonedetentionState = useSelector((state: RootState) => state.getonedetention);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(trashdetentionfn());
  }, [dispatch]);

  const handleRestoreClick = (item: TrashDetention) => {
    setSelectedItem(item);
    setShowRestoreDialog(true);
  };

  const confirmRestore = () => {
    if (selectedItem?.id) {
      setRestoringId(selectedItem.id);
      dispatch(restoringdetentionfn(selectedItem.id));
    }
  };

  const handlePermanentDeleteClick = (item: TrashDetention) => {
    setSelectedItem(item);
    setShowPermanentDeleteDialog(true);
  };

  const confirmPermanentDelete = () => {
    if (selectedItem?.id) {
      toast.success(`Detention #${selectedItem.detention_number} permanently deleted (demo)`);
      setShowPermanentDeleteDialog(false);
      setSelectedItem(null);
      dispatch(trashdetentionfn());
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonedetentionfn(id.toString()));
    setShowViewPopup(true);
  };

  useEffect(() => {
    if (getonedetentionState.data && getonedetentionState.isSuccess) {
      setSelectedItem(getonedetentionState.data);
    }
  }, [getonedetentionState.data, getonedetentionState.isSuccess]);

  useEffect(() => {
    if (restoringdetentionState.isLoading) {
      toast.loading("Restoring detention...", { id: "restore" });
    }
    if (restoringdetentionState.isSuccess) {
      toast.success("Detention restored successfully", { id: "restore" });
      setShowRestoreDialog(false);
      setSelectedItem(null);
      setRestoringId(null);
      dispatch(trashdetentionfn());
      dispatch(resetrestoringdetention());
    }
    if (restoringdetentionState.isError) {
      toast.error(restoringdetentionState.message, { id: "restore" });
      setRestoringId(null);
      dispatch(resetrestoringdetention());
    }
  }, [restoringdetentionState, dispatch]);

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const getGenderBadge = (gender: string) => {
    const g = gender?.toLowerCase();
    if (g === "male") return <Badge className="bg-blue-500">Male</Badge>;
    if (g === "female") return <Badge className="bg-pink-500">Female</Badge>;
    return <Badge variant="outline" className="dark:text-gray-300">{gender || "N/A"}</Badge>;
  };

  const items = trashdetentionState.data as TrashDetention[] || [];

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/detention")} className="text-white hover:bg-white/20">
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Archive className="w-8 h-8" />
                Detention Recycle Bin
              </h1>
              <p className="text-cyan-100">Restore deleted detention records</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => dispatch(trashdetentionfn())} className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2">
            <RefreshCw size={16} className={trashdetentionState.isLoading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Archive className="w-6 h-6" />
            </div>
            <div>
              <p className="text-cyan-100">Deleted Records</p>
              <p className="text-3xl font-bold">{items.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="dark:text-gray-200">Deleted Detention Records ({items.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <Archive className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">Recycle Bin is Empty</p>
              <Button variant="outline" onClick={() => navigate("/dashboard/detention")} className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                Back to Detentions
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                  <TableRow className="dark:border-gray-700">
                    <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Detention #</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Age/Gender</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Case ID</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Cell</TableHead>
                    <TableHead className="font-semibold dark:text-gray-300">Deleted</TableHead>
                    <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item: TrashDetention, index: number) => (
                    <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                      <TableCell className="font-medium dark:text-gray-300">#{item.id}</TableCell>
                      <TableCell>
                        <span className="font-mono text-sm bg-cyan-50 dark:bg-cyan-900/30 px-2 py-1 rounded text-cyan-700 dark:text-cyan-300">
                          {item.detention_number}
                        </span>
                      </TableCell>
                      <TableCell className="flex items-center gap-2 dark:text-gray-300">
                        <UserCircle className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> {item.full_name}
                      </TableCell>
                      <TableCell>
                        <span className="dark:text-gray-300">{item.age}</span> {getGenderBadge(item.gender)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                          #{item.case_id}
                        </Badge>
                      </TableCell>
                      <TableCell className="dark:text-gray-400">{item.cell_number || "—"}</TableCell>
                      <TableCell className="dark:text-gray-400">{formatDate(item.deletedAt)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" disabled={restoringId === item.id} className="dark:hover:bg-gray-700">
                              {restoringId === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreHorizontal className="h-4 w-4 dark:text-gray-400" />}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="dark:bg-gray-800 dark:border-gray-700">
                            <DropdownMenuLabel className="dark:text-gray-400">Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleViewDetails(item.id)} className="dark:hover:bg-gray-700 dark:text-gray-300">
                              <Eye className="mr-2 h-4 w-4" /> View
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRestoreClick(item)} className="text-green-600 dark:text-green-400 dark:hover:bg-gray-700">
                              <RotateCcw className="mr-2 h-4 w-4" /> Restore
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="dark:bg-gray-700" />
                            <DropdownMenuItem onClick={() => handlePermanentDeleteClick(item)} className="text-red-600 dark:text-red-400 dark:hover:bg-gray-700">
                              <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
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

      {/* Restore Dialog */}
      <Dialog open={showRestoreDialog} onOpenChange={setShowRestoreDialog}>
          <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300 dark:bg-gray-800 rounded">
          <DialogHeader className="bg-gradient-to-r from-green-600 to-emerald-700 -mx-6 -mt-6 px-6 py-4 rounded">
            <DialogTitle className="flex items-center gap-2 text-white">
              <RotateCcw className="w-5 h-5" /> Restore Detention
            </DialogTitle>
            <DialogDescription className="text-green-100">Restore this record</DialogDescription>
          
          </DialogHeader>
          <div className="p-4">
            <p className="dark:text-gray-300">Restore <strong>{selectedItem?.full_name}</strong>?</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRestoreDialog(false)} className="dark:border-gray-600 dark:text-gray-300">Cancel</Button>
            <Button onClick={confirmRestore} className="bg-gradient-to-r from-green-600 to-emerald-600">Restore</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Permanent Delete Dialog */}
      <Dialog open={showPermanentDeleteDialog} onOpenChange={setShowPermanentDeleteDialog}>
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300 dark:bg-gray-800">
          <DialogHeader className="bg-gradient-to-r from-red-600 to-rose-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
            <DialogTitle className="flex items-center gap-2 text-white">
              <Trash2 className="w-5 h-5" /> Permanently Delete
            </DialogTitle>
            <DialogDescription className="text-red-100">This cannot be undone</DialogDescription>
            <Button variant="ghost" size="icon" onClick={() => setShowPermanentDeleteDialog(false)} className="absolute right-4 top-4 text-white hover:bg-white/20">
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          <div className="p-4">
            <p className="dark:text-gray-300">Delete <strong>{selectedItem?.full_name}</strong> permanently?</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPermanentDeleteDialog(false)} className="dark:border-gray-600 dark:text-gray-300">Cancel</Button>
            <Button variant="destructive" onClick={confirmPermanentDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Popup */}
      <ViewDetentionPopup
        open={showViewPopup}
        onClose={() => setShowViewPopup(false)}
        detentionData={selectedItem}
        isLoading={getonedetentionState.isLoading}
        onEdit={() => {
          setShowViewPopup(false);
          if (selectedItem) navigate(`/dashboard/detention/update/${selectedItem.id}`);
        }}
        onDelete={() => {
          setShowViewPopup(false);
          if (selectedItem) handlePermanentDeleteClick(selectedItem);
        }}
      />
    </div>
  );
};

export default Trashdetention;