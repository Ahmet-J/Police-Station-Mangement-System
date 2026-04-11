import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getalldetentionfn } from "@/Redux/slice/dashboard backend/Detention Folder/Getalldetentions";
import { removingdetentionfn, resetRemovedetentionState } from "@/Redux/slice/dashboard backend/Detention Folder/removedetention";
import { getonedetentionfn } from "@/Redux/slice/dashboard backend/Detention Folder/Getonedetention";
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
  User,
  Calendar,
  Hash,
  Briefcase,
  UserCircle,
  Clock,
  MapPin,
  Baby,
  Loader2,
  FileText,
  CheckCircle,
  DoorOpen,
} from "lucide-react";

// Import popup components
import CreateDetentionPopup from "../../popout folder/CreateDetentionPopup";
import UpdateDetentionPopup from "../../popout folder/UpdateDetentionPopup";
import ViewDetentionPopup from "../../popout folder/ViewDetentionPopup";
import DeleteConfirmationPopup from "../../popout folder/DeleteConfirmationPopup";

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
  is_deleted?: boolean;
}

const Detention = () => {
  const [selectedDetention, setSelectedDetention] = useState<Detention | null>(null);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [detentionToDelete, setDetentionToDelete] = useState<number | null>(null);
  
  const alldetentionState = useSelector((state: RootState) => state.getalldetention);
  const getonedetentionState = useSelector((state: RootState) => state.getonedetention);
  const removingdetentionState = useSelector((state: RootState) => state.removedetention);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const toastId = "removeDetention";

  useEffect(() => {
    dispatch(getalldetentionfn());
  }, [dispatch]);

  const handleRemove = (id: number) => {
    setDetentionToDelete(id);
    setShowDeletePopup(true);
  };

  const confirmDelete = () => {
    if (detentionToDelete) {
      dispatch(removingdetentionfn(detentionToDelete));
      setShowDeletePopup(false);
      setDetentionToDelete(null);
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonedetentionfn(id.toString()));
    setShowViewPopup(true);
  };

  const handleEdit = (detention: Detention) => {
    setSelectedDetention(detention);
    setShowUpdatePopup(true);
  };

  useEffect(() => {
    if (getonedetentionState.data && getonedetentionState.isSuccess) {
      setSelectedDetention(getonedetentionState.data);
    }
  }, [getonedetentionState.data, getonedetentionState.isSuccess]);

  useEffect(() => {
    if (!showViewPopup && !showUpdatePopup) {
      setSelectedDetention(null);
    }
  }, [showViewPopup, showUpdatePopup]);

  useEffect(() => {
    if (removingdetentionState.isLoading) {
      toast.loading("Deleting detention record...", { id: toastId });
    }
    if (removingdetentionState.isSuccess) {
      toast.success("Detention record deleted successfully", { id: toastId });
      dispatch(getalldetentionfn());
      dispatch(resetRemovedetentionState());
    }
    if (removingdetentionState.isError) {
      toast.error(removingdetentionState.message, { id: toastId });
      dispatch(resetRemovedetentionState());
    }
  }, [removingdetentionState, dispatch]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  const getGenderBadge = (gender: string) => {
    const g = gender?.toLowerCase();
    if (g === "male") return <Badge className="bg-blue-500">Male</Badge>;
    if (g === "female") return <Badge className="bg-pink-500">Female</Badge>;
    return <Badge variant="outline" className="dark:text-gray-300">{gender || "N/A"}</Badge>;
  };

  const getReleaseStatus = (releaseDay?: string) => {
    if (!releaseDay) {
      return <Badge variant="destructive" className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0">In Custody</Badge>;
    }
    return <Badge variant="secondary" className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Released</Badge>;
  };

  const detentions = alldetentionState.data || [];
  
  const totalReports = detentions.length;
  const activeReports = detentions.filter((item: Detention) => !item.release_day).length;
  const deletedReports = detentions.filter((item: Detention) => item.is_deleted).length;

  if (alldetentionState.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin dark:text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <UserCircle className="w-8 h-8" />
              Detention Management
            </h1>
            <p className="text-cyan-100 mt-1">Manage all detention records</p>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowCreatePopup(true)} 
              className="bg-white text-cyan-700 hover:bg-cyan-50 gap-2 shadow-lg dark:bg-gray-800 dark:text-cyan-400 dark:hover:bg-gray-700"
            >
              <Plus size={16} />
              New Detention
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard/detention/trash")}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            >
              <Archive size={16} />
              Recycle Bin
            </Button>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100">Total Reports</p>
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
                <p className="text-red-100">Deleted Reports</p>
                <p className="text-3xl font-bold">{deletedReports}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Trash2 className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detentions Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="text-xl text-gray-800 dark:text-gray-200">All Detention Records ({totalReports})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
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
                  <TableHead className="font-semibold dark:text-gray-300">Arrested</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Status</TableHead>
                  <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detentions.map((item: Detention, index: number) => (
                  <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                    <TableCell className="font-medium dark:text-gray-300">#{item.id}</TableCell>
                    <TableCell>
                      <span className="font-mono text-sm bg-cyan-50 dark:bg-cyan-900/30 px-2 py-1 rounded text-cyan-700 dark:text-cyan-300">
                        {item.detention_number}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <UserCircle className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                        <span className="dark:text-gray-300">{item.full_name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <span className="font-medium dark:text-gray-300">{item.age}</span>
                        {getGenderBadge(item.gender)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                        #{item.case_id}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {item.cell_number ? (
                        <div className="flex items-center gap-1 dark:text-gray-400">
                          <DoorOpen className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                          {item.cell_number}
                        </div>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm dark:text-gray-400">
                        <Calendar className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                        {formatDate(item.arrested_day)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getReleaseStatus(item.release_day)}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-cyan-50 dark:hover:bg-gray-700">
                            <MoreHorizontal className="h-4 w-4 text-gray-600 dark:text-gray-400" />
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
                
                {detentions.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <UserCircle className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                      <p>No detention records found</p>
                      <Button 
                        variant="outline" 
                        className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        onClick={() => setShowCreatePopup(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" /> Add First Detention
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
      <CreateDetentionPopup 
        open={showCreatePopup}
        onClose={() => setShowCreatePopup(false)}
        onSuccess={() => {
          dispatch(getalldetentionfn());
          setShowCreatePopup(false);
        }}
      />

      <UpdateDetentionPopup
        open={showUpdatePopup}
        onClose={() => setShowUpdatePopup(false)}
        detentionData={selectedDetention}
        onSuccess={() => {
          dispatch(getalldetentionfn());
          setShowUpdatePopup(false);
        }}
      />

      <ViewDetentionPopup
        open={showViewPopup}
        onClose={() => setShowViewPopup(false)}
        detentionData={selectedDetention}
        isLoading={getonedetentionState.isLoading}
        onEdit={() => {
          setShowViewPopup(false);
          if (selectedDetention) {
            setShowUpdatePopup(true);
          }
        }}
        onDelete={() => {
          setShowViewPopup(false);
          if (selectedDetention) {
            handleRemove(selectedDetention.id);
          }
        }}
      />

      <DeleteConfirmationPopup
        open={showDeletePopup}
        onClose={() => {
          setShowDeletePopup(false);
          setDetentionToDelete(null);
        }}
        onConfirm={confirmDelete}
        isLoading={removingdetentionState.isLoading}
        title="Delete Detention Record"
        description="Are you sure you want to delete this detention record? This action cannot be undone."
        itemName={detentions.find((d: Detention) => d.id === detentionToDelete)?.detention_number}
      />
    </div>
  );
};

export default Detention;