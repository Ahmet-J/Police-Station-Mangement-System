import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getallcrimefn } from "@/Redux/slice/dashboard backend/Crime folder/Getallcrime";
import { removingcrimefn, resetupdatecrimeState } from "@/Redux/slice/dashboard backend/Crime folder/removecrime";
import { getonecrimefn, resetgetonecrimeState } from "@/Redux/slice/dashboard backend/Crime folder/Getonecrime";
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
  AlertCircle,
  User,
  Briefcase,
  UserCircle,
  Clock,
  Loader2,
  Calendar,
  Hash,
  FileText,
} from "lucide-react";

// Import popup components
import CreateCrimePopup from "../../popout folder/CreateCrimePopup";
import UpdateCrimePopup from "../../popout folder/UpdateCrimePopup";
import ViewCrimePopup from "../../popout folder/ ViewCrimePopup";
import DeleteConfirmationPopup from "../../popout folder/DeleteConfirmationPopup";

interface Crime {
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
}

const Crime = () => {
  const [selectedCrime, setSelectedCrime] = useState<Crime | null>(null);
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [crimeToDelete, setCrimeToDelete] = useState<number | null>(null);
  
  const allcrimesState = useSelector((state: RootState) => state.getallcrime);
  const getonecrimeState = useSelector((state: RootState) => state.getonecrime);
  const removingcrimeState = useSelector((state: RootState) => state.removecrime);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const toastId = "removeCrime";

  useEffect(() => {
    dispatch(getallcrimefn());
  }, [dispatch]);

  const handleRemove = (id: number) => {
    setCrimeToDelete(id);
    setShowDeletePopup(true);
  };

  const confirmDelete = () => {
    if (crimeToDelete) {
      dispatch(removingcrimefn(crimeToDelete));
    }
  };

  const handleViewDetails = (id: number) => {
    dispatch(getonecrimefn(id.toString()));
    setShowViewPopup(true);
  };

  const handleEdit = (crime: Crime) => {
    setSelectedCrime(crime);
    setShowUpdatePopup(true);
  };

  // Handle edit from view popup
  const handleEditFromView = () => {
    setShowViewPopup(false);
    // selectedCrime is already set from getonecrimeState
    setShowUpdatePopup(true);
  };

  // Handle delete from view popup
  const handleDeleteFromView = () => {
    if (selectedCrime) {
      setShowViewPopup(false);
      handleRemove(selectedCrime.id);
    }
  };

  useEffect(() => {
    if (getonecrimeState.data && getonecrimeState.isSuccess) {
      setSelectedCrime(getonecrimeState.data);
    }
  }, [getonecrimeState.data, getonecrimeState.isSuccess]);

  useEffect(() => {
    if (!showViewPopup && !showUpdatePopup) {
      // Reset selected crime when both popups are closed
      setSelectedCrime(null);
      dispatch(resetgetonecrimeState());
    }
  }, [showViewPopup, showUpdatePopup, dispatch]);

  useEffect(() => {
    if (removingcrimeState.isLoading) {
      toast.loading("Deleting crime record...", { id: toastId });
    }
    if (removingcrimeState.isSuccess) {
      toast.success("Crime record deleted successfully", { id: toastId });
      dispatch(getallcrimefn());
      setShowDeletePopup(false);
      setCrimeToDelete(null);
      dispatch(resetupdatecrimeState());
    }
    if (removingcrimeState.isError) {
      toast.error(removingcrimeState.message || "Error deleting crime record", { id: toastId });
      dispatch(resetupdatecrimeState());
    }
  }, [removingcrimeState, dispatch]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString();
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

  const crimes = allcrimesState.data || [];
  
  const totalCrimes = crimes.length;
  const withCase = crimes.filter((c: Crime) => c.case_id).length;
  const withOfficer = crimes.filter((c: Crime) => c.officer_id).length;
  const activeCrimes = crimes.filter((c: Crime) => !c.is_deleted).length;

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-red-600 to-pink-700 rounded p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <AlertCircle className="w-8 h-8" />
              Crimes Management
            </h1>
            <p className="text-red-100 mt-1">View and manage all crime records</p>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowCreatePopup(true)} 
              className="bg-white text-red-700 hover:bg-red-50 gap-2 shadow-lg dark:bg-gray-800 dark:text-red-400 dark:hover:bg-gray-700"
            >
              <Plus size={16} />
              New Crime
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard/crime/trash")}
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
        <Card className="border-0 shadow-lg bg-gradient-to-br from-red-500 to-pink-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Total Crimes</p>
                <p className="text-3xl font-bold">{totalCrimes}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <AlertCircle className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">With Cases</p>
                <p className="text-3xl font-bold">{withCase}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Briefcase className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">With Officers</p>
                <p className="text-3xl font-bold">{withOfficer}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <User className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Active</p>
                <p className="text-3xl font-bold">{activeCrimes}</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Crimes Table */}
      <Card className="border-0 shadow-xl dark:bg-gray-800 rounded">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b dark:from-gray-800 dark:to-gray-800 dark:border-gray-700">
          <CardTitle className="text-xl text-gray-800 dark:text-gray-200">All Crimes</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                <TableRow className="dark:border-gray-700">
                  <TableHead className="font-semibold dark:text-gray-300">ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Crime Type</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Full Name</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Age/Gender</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Case ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Officer ID</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Crime Date</TableHead>
                  <TableHead className="font-semibold dark:text-gray-300">Status</TableHead>
                  <TableHead className="font-semibold text-right dark:text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {crimes.map((item: Crime, index: number) => (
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
                      {item.case_id ? (
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                          #{item.case_id}
                        </Badge>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {item.officer_id ? (
                        <Badge variant="secondary" className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800">
                          #{item.officer_id}
                        </Badge>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm dark:text-gray-400">
                        <Calendar className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                        {formatDate(item.crime_date)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {item.is_deleted ? (
                        <Badge variant="destructive" className="bg-gray-500">Deleted</Badge>
                      ) : (
                        <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-red-50 dark:hover:bg-gray-700">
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
                            disabled={item.is_deleted}
                          >
                            <Trash2 size={14} /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                
                {crimes.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <AlertCircle className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                      <p>No crime records found</p>
                      <Button 
                        variant="outline" 
                        className="mt-4 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        onClick={() => setShowCreatePopup(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" /> Add First Crime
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
      <CreateCrimePopup 
        open={showCreatePopup}
        onClose={() => setShowCreatePopup(false)}
        onSuccess={() => {
          dispatch(getallcrimefn());
          setShowCreatePopup(false);
        }}
      />

      <UpdateCrimePopup
        open={showUpdatePopup}
        onClose={() => {
          setShowUpdatePopup(false);
          setSelectedCrime(null);
        }}
        crimeData={selectedCrime}
        onSuccess={() => {
          dispatch(getallcrimefn());
          setShowUpdatePopup(false);
          setSelectedCrime(null);
        }}
      />

      <ViewCrimePopup
        open={showViewPopup}
        onClose={() => {
          setShowViewPopup(false);
          setSelectedCrime(null);
          dispatch(resetgetonecrimeState());
        }}
        crimeData={selectedCrime}
        isLoading={getonecrimeState.isLoading}
        onEdit={handleEditFromView}
        onDelete={handleDeleteFromView}
      />

      <DeleteConfirmationPopup
        open={showDeletePopup}
        onClose={() => {
          setShowDeletePopup(false);
          setCrimeToDelete(null);
        }}
        onConfirm={confirmDelete}
        isLoading={removingcrimeState.isLoading}
        title="Delete Crime Record"
        description="Are you sure you want to delete this crime record? This action cannot be undone."
        itemName={crimes.find((c: Crime) => c.id === crimeToDelete)?.crime_type}
      />
    </div>
  );
};

export default Crime;