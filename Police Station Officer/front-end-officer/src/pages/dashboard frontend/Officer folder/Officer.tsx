import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getallofficersfn } from "@/Redux/slice/Dashboard back/Officer folder/Getallofficers";
import { removingofficerfn, resetupdateofficerState } from "@/Redux/slice/Dashboard back/Officer folder/removeofficer";
import { getoneofficerfn } from "@/Redux/slice/Dashboard back/Officer folder/getoneofficer";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Plus,
  Archive,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Badge as BadgeIcon,
  User,
  Shield,
  Building2,
  Loader2,
} from "lucide-react";

// Import popup components
import CreateOfficerPopup from "../../popout folder/CreateOfficerPopup";
import UpdateOfficerPopup from "../../popout folder/UpdateOfficerPopup";
import ViewOfficerPopup from "../../popout folder/ViewOfficerPopup";
import DeleteConfirmationPopup from "../../popout folder/DeleteConfirmationPopup";

interface Officer {
  id: number;
  full_name: string;
  email: string;
  badgeNumber: string;
  rank: string;
  department_id: number;
  phone: string;
  isActive: boolean | string | number;
}

const Officer = () => {
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [officerToDelete, setOfficerToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  
  const allofficersState = useSelector((state: RootState) => (state as any).getallofficers);
  const getoneofficerState = useSelector((state: RootState) => (state as any).getoneofficer);
  const removingofficerState = useSelector((state: RootState) => (state as any).removingofficer);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const toastId = "remove officer";

  useEffect(() => {
    dispatch(getallofficersfn());
  }, [dispatch]);

  const handleRemove = (id: number) => {
    setOfficerToDelete(id);
    setShowDeletePopup(true);
  };

  const confirmDelete = () => {
    if (officerToDelete) {
      setIsDeleting(officerToDelete);
      dispatch(removingofficerfn(officerToDelete));
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getoneofficerfn(id.toString()));
    setShowViewPopup(true);
  };

  const handleEdit = (officer: Officer) => {
    setSelectedOfficer(officer);
    setShowUpdatePopup(true);
  };

  useEffect(() => {
    if (getoneofficerState?.data && getoneofficerState?.isSuccess) {
      setSelectedOfficer(getoneofficerState.data as Officer);
    }
  }, [getoneofficerState?.data, getoneofficerState?.isSuccess]);

  useEffect(() => {
    if (!showViewPopup && !showUpdatePopup) {
      setSelectedOfficer(null);
    }
  }, [showViewPopup, showUpdatePopup]);

  useEffect(() => {
    if (removingofficerState?.isLoading) {
      toast.loading("Removing officer...", { id: toastId });
    }
    if (removingofficerState?.isSuccess) {
      toast.success("Officer removed successfully", { id: toastId });
      setIsDeleting(null);
      setShowDeletePopup(false);
      setOfficerToDelete(null);
      dispatch(getallofficersfn());
      dispatch(resetupdateofficerState());
    }
    if (removingofficerState?.isError) {
      toast.error(removingofficerState.message || "Error removing officer", { id: toastId });
      setIsDeleting(null);
  
    }
        dispatch(resetupdateofficerState());
  }, [removingofficerState, dispatch]);

  const isOfficerActive = (officer: any) => {
    return officer.isActive === true || 
           officer.isActive === "true" || 
           officer.isActive === 1 || 
           officer.isActive === "1" ||
           officer.isActive === "active" ||
           String(officer.isActive).toLowerCase() === "true";
  };

  const getInitials = (name: string) => {
    if (!name) return "OF";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const officers = allofficersState?.data || [];
  
  const totalOfficers = officers.length;
  const activeOfficers = officers.filter((o: any) => isOfficerActive(o)).length;
  const inactiveOfficers = officers.filter((o: any) => !isOfficerActive(o)).length;

  if (allofficersState?.isLoading && officers.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600 dark:text-purple-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-violet-700 rounded p-6 text-white shadow-lg ">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <User className="w-8 h-8" />
              Officers Management
            </h1>
            <p className="text-purple-100 mt-1">Manage all police officers</p>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowCreatePopup(true)} 
              className="bg-white text-purple-700 hover:bg-purple-50 gap-2 shadow-lg dark:bg-gray-800 dark:text-purple-400 dark:hover:bg-gray-700"
            >
              <Plus size={16} />
              New Officer
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard/officer/trash")}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            >
              <Archive size={16} />
              Recycle Bin
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-violet-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Total Officers</p>
                <p className="text-3xl font-bold">{totalOfficers}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <BadgeIcon className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Active</p>
                <p className="text-3xl font-bold">{activeOfficers}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <UserCheck className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-red-500 to-rose-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Inactive</p>
                <p className="text-3xl font-bold">{inactiveOfficers}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <UserX className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">With Email</p>
                <p className="text-3xl font-bold">
                  {officers.filter((o: any) => o.email).length}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Mail className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Officers Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="text-xl text-gray-800 dark:text-gray-200">All Officers ({totalOfficers})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                <TableRow className="dark:border-gray-700">
                  <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Officer</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Email</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Badge Number</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Rank</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Department</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Phone</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Status</TableHead>
                  <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {officers.map((item: any, index: number) => {
                  const isActive = isOfficerActive(item);
                  return (
                    <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                      <TableCell className="font-medium dark:text-gray-300">#{item.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500">
                            <AvatarFallback className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs">
                              {getInitials(item.full_name)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium dark:text-gray-300">{item.full_name || "N/A"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 dark:text-gray-400">
                          <Mail size={14} className="text-gray-400 dark:text-gray-500" />
                          <span className="text-sm">{item.email || "N/A"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-sm bg-purple-50 dark:bg-purple-900/30 px-2 py-1 rounded text-purple-700 dark:text-purple-300">
                          {item.badgeNumber || "N/A"}
                        </span>
                      </TableCell>
                      <TableCell>
                        {item.rank ? (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800 capitalize">
                            {item.rank}
                          </Badge>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-500">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {item.department_id ? (
                          <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800">
                            #{item.department_id}
                          </Badge>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-500">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {item.phone ? (
                          <div className="flex items-center gap-1 dark:text-gray-400">
                            <Phone size={14} className="text-gray-400 dark:text-gray-500" />
                            {item.phone}
                          </div>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-500">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={isActive ? "default" : "secondary"} 
                          className={isActive ? "bg-gradient-to-r from-green-500 to-green-600 text-white border-0" : "dark:bg-gray-700 dark:text-gray-300"}>
                          {isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button 
                              variant="ghost" 
                              className="h-8 w-8 p-0 hover:bg-purple-50 dark:hover:bg-gray-700"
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
                  );
                })}
                
                {officers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <User className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                      <p>No officers found</p>
                      <Button 
                        variant="outline" 
                        className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        onClick={() => setShowCreatePopup(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" /> Add First Officer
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
        <CreateOfficerPopup 
          open={showCreatePopup}
          onClose={() => setShowCreatePopup(false)}
          onSuccess={() => {
            dispatch(getallofficersfn());
            setShowCreatePopup(false);
          }}
        />
      )}

      {showUpdatePopup && selectedOfficer && (
        <UpdateOfficerPopup
          open={showUpdatePopup}
          onClose={() => setShowUpdatePopup(false)}
          officerData={selectedOfficer}
          onSuccess={() => {
            dispatch(getallofficersfn());
            setShowUpdatePopup(false);
            setSelectedOfficer(null);
          }}
        />
      )}

      {showViewPopup && (
        <ViewOfficerPopup
          open={showViewPopup}
          onClose={() => {
            setShowViewPopup(false);
            setSelectedOfficer(null);
          }}
          officerData={selectedOfficer}
          isLoading={getoneofficerState?.isLoading}
          onEdit={() => {
            setShowViewPopup(false);
            if (selectedOfficer) {
              setShowUpdatePopup(true);
            }
          }}
          onDelete={() => {
            setShowViewPopup(false);
            if (selectedOfficer) {
              handleRemove(selectedOfficer.id);
            }
          }}
        />
      )}

      {showDeletePopup && (
        <DeleteConfirmationPopup
          open={showDeletePopup}
          onClose={() => {
            setShowDeletePopup(false);
            setOfficerToDelete(null);
          }}
          onConfirm={confirmDelete}
          isLoading={removingofficerState?.isLoading || false}
          title="Delete Officer"
          description="Are you sure you want to delete this officer? This action cannot be undone."
          itemName={officers.find((o: any) => o.id === officerToDelete)?.full_name}
        />
      )}
    </div>
  );
};

export default Officer;