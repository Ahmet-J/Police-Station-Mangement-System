import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { trashofficerfn } from "@/Redux/slice/Dashboard back/Officer folder/Trashofficers";
import { retoreofficerfn } from "@/Redux/slice/Dashboard back/Officer folder/restoreofficer";
import { resetupdateofficerState } from "@/Redux/slice/Dashboard back/Officer folder/removeofficer";
import { getoneofficerfn } from "@/Redux/slice/Dashboard back/Officer folder/getoneofficer";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  MoreHorizontal,
  RefreshCw,
  Trash2,
  Archive,
  User,
  Mail,
  Phone,
  Badge as BadgeIcon,
  ArrowLeft,
  Eye,
  Loader2,
  RotateCcw,
  X,
} from "lucide-react";

// Import View Popup
import ViewOfficerPopup from "../../popout folder/ViewOfficerPopup";

interface TrashOfficer {
  id: number;
  full_name: string;
  email: string;
  badgeNumber: string;
  rank: string;
  department_id: number;
  phone: string;
  deletedAt?: string;
}

const Trashofficers = () => {
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showPermanentDeleteDialog, setShowPermanentDeleteDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TrashOfficer | null>(null);
  
  const trashofficersState = useSelector((state: RootState) => state.trashofficers);
  const restoreofficerState = useSelector((state: RootState) => state.restoreofficer);
  const getoneofficerState = useSelector((state: RootState) => state.getoneofficer);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(trashofficerfn());
  }, [dispatch]);

  const handleRestoreClick = (item: TrashOfficer) => {
    setSelectedItem(item);
    setShowRestoreDialog(true);
  };

  const confirmRestore = () => {
    if (selectedItem?.id) {
      setRestoringId(selectedItem.id);
      dispatch(retoreofficerfn(selectedItem.id));
    }
  };

  const handlePermanentDeleteClick = (item: TrashOfficer) => {
    setSelectedItem(item);
    setShowPermanentDeleteDialog(true);
  };

  const confirmPermanentDelete = () => {
    if (selectedItem?.id) {
      toast.success(`Officer ${selectedItem.full_name} permanently deleted (demo)`);
      setShowPermanentDeleteDialog(false);
      setSelectedItem(null);
      dispatch(trashofficerfn());
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getoneofficerfn(id.toString()));
    setShowViewPopup(true);
  };

  useEffect(() => {
    if (getoneofficerState.data && getoneofficerState.isSuccess) {
      setSelectedItem(getoneofficerState.data);
    }
  }, [getoneofficerState.data, getoneofficerState.isSuccess]);

  useEffect(() => {
    if (restoreofficerState.isLoading) {
      toast.loading("Restoring officer...", { id: "restore" });
    }
    if (restoreofficerState.isSuccess) {
      toast.success("Officer restored successfully", { id: "restore" });
      setShowRestoreDialog(false);
      setSelectedItem(null);
      setRestoringId(null);
      dispatch(trashofficerfn());
      dispatch(resetupdateofficerState());
    }
    if (restoreofficerState.isError) {
      toast.error(restoreofficerState.message, { id: "restore" });
      setRestoringId(null);
      dispatch(resetupdateofficerState());
    }
  }, [restoreofficerState, dispatch]);

  const getInitials = (name: string) => {
    if (!name) return "OF";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
  };

  const items = trashofficersState.data as unknown as TrashOfficer[] || [];

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-violet-700 rounded p-6 text-white shadow-lg ">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/officer")} className="text-white hover:bg-white/20">
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Archive className="w-8 h-8" />
                Officer Recycle Bin
              </h1>
              <p className="text-purple-100">Restore deleted officers</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => dispatch(trashofficerfn())} className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2">
            <RefreshCw size={16} className={trashofficersState.isLoading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-violet-600 text-white rounded">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Archive className="w-6 h-6" />
            </div>
            <div>
              <p className="text-purple-100">Deleted Officers</p>
              <p className="text-3xl font-bold">{items.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="dark:text-gray-200">Deleted Officers ({items.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <Archive className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">Recycle bin is empty</p>
              <Button variant="outline" onClick={() => navigate("/dashboard/officer")} className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                Back to Officers
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                <TableRow className="dark:border-gray-700">
                  <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Officer</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Email</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Badge</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Rank</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Deleted</TableHead>
                  <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item: TrashOfficer, index: number) => (
                  <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                    <TableCell className="dark:text-gray-300">#{item.id}</TableCell>
                    <TableCell className="flex items-center gap-3">
                      <Avatar className="w-8 h-8 bg-purple-500">
                        <AvatarFallback className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                          {getInitials(item.full_name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="dark:text-gray-300">{item.full_name}</span>
                    </TableCell>
                    <TableCell className="dark:text-gray-400">{item.email}</TableCell>
                    <TableCell className="font-mono dark:text-gray-300">{item.badgeNumber}</TableCell>
                    <TableCell><Badge variant="outline" className="dark:text-gray-300">{item.rank || "—"}</Badge></TableCell>
                    <TableCell className="dark:text-gray-400">{item.deletedAt ? new Date(item.deletedAt).toLocaleDateString() : "—"}</TableCell>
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
          )}
        </CardContent>
      </Card>

      {/* Dialogs */}
      <Dialog open={showRestoreDialog} onOpenChange={setShowRestoreDialog}>
         <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300 dark:bg-gray-800 rounded">
          <DialogHeader className="bg-gradient-to-r from-green-600 to-emerald-700 -mx-6 -mt-6 px-6 py-4 rounded">
            <DialogTitle className="flex items-center gap-2 text-white">
              <RotateCcw className="w-5 h-5" /> Restore Officer
            </DialogTitle>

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

      <Dialog open={showPermanentDeleteDialog} onOpenChange={setShowPermanentDeleteDialog}>
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300 dark:bg-gray-800">
          <DialogHeader className="bg-gradient-to-r from-red-600 to-rose-700 -mx-6 -mt-6 px-6 py-4 rounded">
            <DialogTitle className="flex items-center gap-2 text-white">
              <Trash2 className="w-5 h-5" /> Permanently Delete
            </DialogTitle>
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
      <ViewOfficerPopup
        open={showViewPopup}
        onClose={() => setShowViewPopup(false)}
        officerData={selectedItem}
        isLoading={getoneofficerState.isLoading}
        onEdit={() => {
          setShowViewPopup(false);
          if (selectedItem) navigate(`/dashboard/officer/update/${selectedItem.id}`);
        }}
        onDelete={() => {
          setShowViewPopup(false);
          if (selectedItem) handlePermanentDeleteClick(selectedItem);
        }}
      />
    </div>
  );
};

export default Trashofficers;