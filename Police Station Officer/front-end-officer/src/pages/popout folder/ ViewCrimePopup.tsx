import { Button } from "@/components/ui/button";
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
  AlertCircle,
  Calendar,
  Hash,
  FileText,
  UserCircle,
  Briefcase,
  Clock,
  CheckCircle,
  XCircle,
  Pencil,
  Trash2,
  Loader2,
  User,
} from "lucide-react";

interface CrimeData {
  id?: number;
  crime_type?: string;
  description?: string;
  crime_date?: string;
  reported_at?: string;
  full_name?: string;
  age?: number;
  gender?: string;
  is_deleted?: boolean;
  case_id?: number;
  reporting_id?: number;
  officer_id?: number;
  createdAt?: string;
  updatedAt?: string;
}

interface ViewCrimePopupProps {
  open: boolean;
  onClose: () => void;
  crimeData: CrimeData | CrimeData[] | null;
  isLoading: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewCrimePopup = ({
  open,
  onClose,
  crimeData,
  isLoading,
  onEdit,
  onDelete,
}: ViewCrimePopupProps) => {
  // Extract crime from array if needed
  const getCrime = (): CrimeData | null => {
    if (!crimeData) return null;
    if (Array.isArray(crimeData) && crimeData.length > 0) {
      return crimeData[0];
    }
    return crimeData as CrimeData;
  };
  
  const crime = getCrime();

  // Debug logging
  console.log("=== ViewCrimePopup Debug ===");
  console.log("open:", open);
  console.log("isLoading:", isLoading);
  console.log("crimeData (raw):", crimeData);
  console.log("crime (processed):", crime);
  console.log("full_name:", crime?.full_name);
  console.log("crime_type:", crime?.crime_type);
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not set";
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return "Invalid date";
    }
  };

  const getGenderBadge = (gender?: string) => {
    const genderLower = (gender || "").toLowerCase();
    if (genderLower === "male") {
      return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Male</Badge>;
    } else if (genderLower === "female") {
      return <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">Female</Badge>;
    } else {
      return <Badge variant="outline">{gender || "Not specified"}</Badge>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-purple-600 to-indigo-700 -mx-6 -mt-6 px-6 py-4 rounded-t">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <AlertCircle className="w-6 h-6" />
            Crime Record Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this crime record
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
          </div>
        ) : crime ? (
          <div className="space-y-6 py-4">
            {/* Crime Header */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded border border-purple-100">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Hash className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Crime ID</p>
                    <p className="text-xl font-bold text-gray-900">#{crime.id || "N/A"}</p>
                  </div>
                </div>
                {crime.is_deleted ? (
                  <Badge variant="destructive" className="bg-gray-500">Deleted</Badge>
                ) : (
                  <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>
                )}
              </div>
            </div>

            {/* Crime Type */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-purple-600" />
                Crime Type
              </p>
              <p className="text-lg font-semibold text-gray-900 bg-gray-50 p-3 rounded border border-gray-100 capitalize">
                {crime.crime_type || "Not specified"}
              </p>
            </div>

            {/* Description */}
            {crime.description && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Description
                </p>
                <p className="text-gray-700 bg-gray-50 p-3 rounded border border-gray-100 whitespace-pre-wrap">
                  {crime.description}
                </p>
              </div>
            )}

            {/* Person Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded border border-blue-100">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-4">
                <UserCircle className="w-5 h-5 text-blue-600" />
                Person Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Full Name</p>
                  <p className="font-medium flex items-center gap-1">
                    <User className="w-3 h-3 text-blue-600" />
                    {crime.full_name || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Age / Gender</p>
                  <p className="font-medium">
                    {crime.age || "?"} • {getGenderBadge(crime.gender)}
                  </p>
                </div>
              </div>
            </div>

            {/* Related IDs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded border border-orange-100">
                <p className="text-xs text-gray-500 mb-1">Case ID</p>
                <p className="font-medium">
                  {crime.case_id ? (
                    <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200">
                      #{crime.case_id}
                    </Badge>
                  ) : (
                    <span className="text-gray-400">Not assigned</span>
                  )}
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded border border-green-100">
                <p className="text-xs text-gray-500 mb-1">Reporting ID</p>
                <p className="font-medium">
                  {crime.reporting_id ? (
                    <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                      #{crime.reporting_id}
                    </Badge>
                  ) : (
                    <span className="text-gray-400">Not assigned</span>
                  )}
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded border border-purple-100">
                <p className="text-xs text-gray-500 mb-1">Officer ID</p>
                <p className="font-medium">
                  {crime.officer_id ? (
                    <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-200">
                      #{crime.officer_id}
                    </Badge>
                  ) : (
                    <span className="text-gray-400">Not assigned</span>
                  )}
                </p>
              </div>
            </div>

            {/* Dates */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded border border-gray-200">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-600" />
                Important Dates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-gray-500">Crime Date</p>
                  <p className="font-medium">{formatDate(crime.crime_date)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Reported At</p>
                  <p className="font-medium">{formatDate(crime.reported_at)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Created</p>
                  <p className="font-medium">{formatDate(crime.createdAt)}</p>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-gray-500">Record Status:</p>
              {crime.is_deleted ? (
                <span className="flex items-center gap-1 text-red-600">
                  <XCircle size={16} /> Deleted
                </span>
              ) : (
                <span className="flex items-center gap-1 text-green-600">
                  <CheckCircle size={16} /> Active
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No crime data available</p>
              <p className="text-xs text-gray-400 mt-2">crime is null</p>
            </div>
          </div>
        )}

        <DialogFooter className="gap-2 border-t pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="border-gray-300 hover:bg-gray-50"
          >
            Close
          </Button>
          <div className="flex gap-2">
            <Button
              variant="default"
              onClick={onEdit}
              disabled={!crime || isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white gap-2"
            >
              <Pencil size={14} />
              Edit
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onDelete();
                onClose();
              }}
              disabled={!crime || isLoading}
              className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white gap-2"
            >
              <Trash2 size={14} />
              Delete
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ViewCrimePopup;