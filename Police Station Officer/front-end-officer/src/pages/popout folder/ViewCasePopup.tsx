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
  Briefcase,
  User,
  Calendar,
  Tag,
  AlertCircle,
  FileText,
  Eye,
  Phone,
  MapPin,
  Home,
  UserCircle,
  Clock,
  CheckCircle,
  XCircle,
  Hash,
  Pencil,
  Trash2,
  Loader2,
  X,
} from "lucide-react";

interface CaseData {
  id?: number;
  full_name?: string;
  case_number?: string;
  title?: string;
  description?: string;
  crime_type?: string;
  age?: number;
  status?: string;
  reporter_type?: string;
  eyewitness?: string;
  address?: string;
  closed_at?: string;
  evidence?: string;
  gender?: string;
  location?: string;
  notes?: string;
  phone?: string;
  opened_at?: string;
  createdAt?: string;
  updatedAt?: string;
  officer_id?: number;
  department_id?: number;
}

interface ViewCasePopupProps {
  open: boolean;
  onClose: () => void;
  caseData: CaseData | null;
  isLoading: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewCasePopup = ({
  open,
  onClose,
  caseData,
  isLoading,
  onEdit,
  onDelete,
}: ViewCasePopupProps) => {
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

  const getStatusBadge = (status?: string) => {
    const statusLower = (status || "").toLowerCase().trim();
    
    if (statusLower === "open" || statusLower === "active") {
      return <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>;
    } else if (statusLower === "closed" || statusLower === "completed") {
      return <Badge className="bg-gradient-to-r from-gray-500 to-gray-600 text-white border-0">Closed</Badge>;
    } else if (statusLower === "pending" || statusLower === "cs" || statusLower === "av a") {
      return <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">Pending</Badge>;
    } else {
      return <Badge variant="outline">{status || "Unknown"}</Badge>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
       <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-purple-600 -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Briefcase className="w-6 h-6" />
            Case Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this case
          </DialogDescription>
        
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
          </div>
        ) : caseData ? (
          <div className="space-y-6 py-4">
            {/* Case Header */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xs border border-purple-100">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Hash className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Case Number</p>
                    <p className="text-xl font-bold text-gray-900">{caseData.case_number || "N/A"}</p>
                  </div>
                </div>
                {getStatusBadge(caseData.status)}
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <Tag className="w-4 h-4 text-purple-600" />
                Case Title
              </p>
              <p className="text-lg font-semibold text-gray-900 bg-gray-50 p-3 rounded-xs border border-gray-100">
                {caseData.title || "Untitled"}
              </p>
            </div>

            {/* Description */}
            {caseData.description && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Description
                </p>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-xs border border-gray-100 whitespace-pre-wrap">
                  {caseData.description}
                </p>
              </div>
            )}

            {/* Person Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xs border border-blue-100">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-4">
                <UserCircle className="w-5 h-5 text-blue-600" />
                Person Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Full Name</p>
                  <p className="font-medium flex items-center gap-1">
                    <User className="w-3 h-3 text-blue-600" />
                    {caseData.full_name || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Age / Gender</p>
                  <p className="font-medium">
                    {caseData.age || "?"} • {caseData.gender || "N/A"}
                  </p>
                </div>
                {caseData.phone && (
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="font-medium flex items-center gap-1">
                      <Phone className="w-3 h-3 text-blue-600" />
                      {caseData.phone}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Crime Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-xs border border-orange-100">
                <p className="text-xs text-gray-500 mb-1">Crime Type</p>
                <p className="font-medium capitalize">
                  <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200">
                    {caseData.crime_type || "Not specified"}
                  </Badge>
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                <p className="text-xs text-gray-500 mb-1">Reporter Type</p>
                <p className="font-medium capitalize">
                  {caseData.reporter_type || "Not specified"}
                </p>
              </div>
            </div>

            {/* Location Information */}
            {(caseData.address || caseData.location) && (
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-xs border border-gray-200">
                <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-gray-600" />
                  Location
                </h3>
                <div className="space-y-2">
                  {caseData.location && (
                    <p className="text-sm">
                      <span className="text-gray-500">Area:</span> {caseData.location}
                    </p>
                  )}
                  {caseData.address && (
                    <p className="text-sm">
                      <span className="text-gray-500">Address:</span> {caseData.address}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Evidence and Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {caseData.evidence && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-purple-600" />
                    Evidence
                  </p>
                  <p className="text-sm bg-gray-50 p-3 rounded-xs border border-gray-100">
                    {caseData.evidence}
                  </p>
                </div>
              )}
              
              {caseData.eyewitness && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-purple-600" />
                    Eyewitness
                  </p>
                  <p className="text-sm bg-gray-50 p-3 rounded-xs border border-gray-100">
                    {caseData.eyewitness}
                  </p>
                </div>
              )}
            </div>

            {caseData.notes && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Notes
                </p>
                <p className="text-sm bg-gray-50 p-3 rounded-xs border border-gray-100">
                  {caseData.notes}
                </p>
              </div>
            )}

            {/* Timestamps */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-xs border border-gray-200">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-600" />
                Important Dates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                {caseData.opened_at && (
                  <div>
                    <p className="text-xs text-gray-500">Opened</p>
                    <p className="font-medium">{formatDate(caseData.opened_at)}</p>
                  </div>
                )}
                {caseData.closed_at && (
                  <div>
                    <p className="text-xs text-gray-500">Closed</p>
                    <p className="font-medium">{formatDate(caseData.closed_at)}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-500">Created</p>
                  <p className="font-medium">{formatDate(caseData.createdAt)}</p>
                </div>
              </div>
            </div>

            {/* Assigned IDs */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                Case ID: #{caseData.id}
              </Badge>
              {caseData.officer_id && (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Officer: #{caseData.officer_id}
                </Badge>
              )}
              {caseData.department_id && (
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Dept: #{caseData.department_id}
                </Badge>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-500">No case data available</p>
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
              disabled={!caseData || isLoading}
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
              disabled={!caseData || isLoading}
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

export default ViewCasePopup;