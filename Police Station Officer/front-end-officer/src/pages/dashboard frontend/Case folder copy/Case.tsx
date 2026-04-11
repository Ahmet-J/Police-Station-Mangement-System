import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getallcasesfn } from "@/Redux/slice/dashboard backend/case folder/getallcases";
import { removingcasefn, resetupdatecaseState } from "@/Redux/slice/dashboard backend/case folder/removecase";
import { getonecasefn } from "@/Redux/slice/dashboard backend/case folder/getonecase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Briefcase,
  User,
  Calendar,
  Tag,
  AlertCircle,
  XCircle,
  CheckCircle,
  Clock,
  Hash,
  FileText,
  Phone,
  MapPin,
  Home,
  UserCircle,
  Scale,
  Loader2,
} from "lucide-react";

// Import popup components
import CreateCasePopup from "../../popout folder/ CreateCasePopup";

import ViewCasePopup from "../../popout folder/ViewCasePopup";
import DeleteConfirmationPopup from "../../popout folder/DeleteConfirmationPopup";

interface CaseData {
  id: number;
  case_number: string;
  title: string;
  full_name: string;
  crime_type: string;
  status: string;
  createdAt: string;
  [key: string]: any;
}

const Case = () => {
  const [selectedCase, setSelectedCase] = useState<CaseData | null>(null);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [caseToDelete, setCaseToDelete] = useState<number | null>(null);
  
  const allcasesState = useSelector((state: RootState) => state.getallcase);
  const getonecaseState = useSelector((state: RootState) => state.getonecase);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getallcasesfn());
  }, [dispatch]);

  const toastId = "remove case";
  const removingcaseState = useSelector((state: RootState) => state.removecase);

  const handleRemove = (id: number) => {
    setCaseToDelete(id);
    setShowDeletePopup(true);
  };

  const confirmDelete = () => {
    if (caseToDelete) {
      dispatch(removingcasefn(caseToDelete));
      setShowDeletePopup(false);
      setCaseToDelete(null);
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonecasefn(id.toString()));
    setShowViewPopup(true);
  };

  const handleEdit = (caseItem: CaseData) => {
    setSelectedCase(caseItem);
    setShowUpdatePopup(true);
  };

  useEffect(() => {
    if (getonecaseState.data && getonecaseState.isSuccess) {
      setSelectedCase(getonecaseState.data);
    }
  }, [getonecaseState.data, getonecaseState.isSuccess]);

  useEffect(() => {
    if (!showViewPopup && !showUpdatePopup) {
      setSelectedCase(null);
    }
  }, [showViewPopup, showUpdatePopup]);

  useEffect(() => {
    if (removingcaseState.isLoading) {
      toast.loading("Removing case...", { id: toastId });
    }
    if (removingcaseState.isSuccess) {
      toast.success("Case removed successfully", { id: toastId });
      dispatch(getallcasesfn());
    }
    if (removingcaseState.isError) {
      toast.error(removingcaseState.message, { id: toastId });
    }
    dispatch(resetupdatecaseState());
  }, [removingcaseState, dispatch]);

  const getStatusBadge = (status: string) => {
    const statusLower = status?.toLowerCase() || "";
    
    if (statusLower === "active" || statusLower === "open") {
      return <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>;
    } else if (statusLower === "closed") {
      return <Badge className="bg-gradient-to-r from-gray-500 to-gray-600 text-white border-0">Closed</Badge>;
    } else if (statusLower === "pending") {
      return <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">Pending</Badge>;
    }
    return <Badge variant="outline">{status || "Unknown"}</Badge>;
  };

  const cases = allcasesState.data || [];
  
  const activeCases = cases.filter((c: any) => 
    c.status?.toLowerCase() === "active" || c.status?.toLowerCase() === "open"
  ).length;
  const pendingCases = cases.filter((c: any) => c.status?.toLowerCase() === "pending").length;
  const closedCases = cases.filter((c: any) => c.status?.toLowerCase() === "closed").length;

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded p-6 text-white shadow-lg ">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Briefcase className="w-8 h-8" />
              Cases Management
            </h1>
            <p className="text-blue-100 mt-1">Manage and track all criminal cases</p>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowCreatePopup(true)} 
              className="bg-white text-blue-700 hover:bg-blue-50 gap-2 shadow-lg dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
            >
              <Plus size={16} />
              New Case
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard/case/trash")}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30 gap-2"
            >
              <Archive size={16} />
              Recycle Bin
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards with gradients */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 shadow-lg rounded bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total Cases</p>
                <p className="text-3xl font-bold">{cases.length}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Briefcase className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg rounded bg-gradient-to-br from-green-500 to-green-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Active Cases</p>
                <p className="text-3xl font-bold">{activeCases}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br rounded from-orange-500 to-orange-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Pending Cases</p>
                <p className="text-3xl font-bold">{pendingCases}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-gray-500 to-gray-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-100">Closed Cases</p>
                <p className="text-3xl font-bold">{closedCases}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <XCircle className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cases Table */}
      <Card className="border-0 shadow-xl rounded dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50  to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="text-xl text-gray-800 dark:text-gray-200">All Cases</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                <TableRow className="dark:border-gray-700">
                  <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Case Number</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Title</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Crime Type</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Status</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Created At</TableHead>
                  <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cases.map((item: any, index: number) => (
                  <TableRow key={item.id} className={`${index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/50"} dark:border-gray-700`}>
                    <TableCell className="font-medium dark:text-gray-300">#{item.id}</TableCell>
                    <TableCell>
                      <span className="font-mono text-sm bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded dark:text-blue-300">
                        {item.case_number}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <UserCircle className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                        <span className="dark:text-gray-300">{item.full_name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate dark:text-gray-300">{item.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800">
                        {item.crime_type}
                      </Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm dark:text-gray-400">
                        <Calendar className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-blue-50 dark:hover:bg-gray-700">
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
                
                {cases.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <Briefcase className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                      <p>No cases found</p>
                      <Button 
                        variant="outline" 
                        className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        onClick={() => setShowCreatePopup(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" /> Add First Case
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
      <CreateCasePopup 
        open={showCreatePopup}
        onClose={() => setShowCreatePopup(false)}
        onSuccess={() => {
          dispatch(getallcasesfn());
          setShowCreatePopup(false);
        }}
      />

      <CreateCasePopup
        open={showUpdatePopup}
        onClose={() => setShowUpdatePopup(false)}
        caseData={selectedCase}
        onSuccess={() => {
          dispatch(getallcasesfn());
          setShowUpdatePopup(false);
        }}
      />

      <ViewCasePopup
        open={showViewPopup}
        onClose={() => setShowViewPopup(false)}
        caseData={selectedCase}
        isLoading={getonecaseState.isLoading}
        onEdit={() => {
          setShowViewPopup(false);
          if (selectedCase) {
            setShowUpdatePopup(true);
          }
        }}
        onDelete={() => {
          setShowViewPopup(false);
          if (selectedCase) {
            handleRemove(selectedCase.id);
          }
        }}
      />

      <DeleteConfirmationPopup
        open={showDeletePopup}
        onClose={() => {
          setShowDeletePopup(false);
          setCaseToDelete(null);
        }}
        onConfirm={confirmDelete}
        isLoading={removingcaseState.isLoading}
        title="Delete Case"
        description="Are you sure you want to delete this case? This action cannot be undone."
        itemName={cases.find((c: any) => c.id === caseToDelete)?.case_number}
      />
    </div>
  );
};

export default Case;