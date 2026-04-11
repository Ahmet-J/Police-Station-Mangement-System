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
  UserCircle,
  Hash,
  User,
  Baby,
  Calendar,
  MapPin,
  Home,
  Phone,
  Briefcase,
  AlertCircle,
  Clock,
  FileText,
  Stethoscope,
  Scale,
  DoorOpen,
  Pencil,
  Trash2,
  Loader2,
  X,
  CheckCircle,
  XCircle,
} from "lucide-react";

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

interface ViewDetentionPopupProps {
  open: boolean;
  onClose: () => void;
  detentionData: Detention | null;
  isLoading: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewDetentionPopup = ({
  open,
  onClose,
  detentionData,
  isLoading,
  onEdit,
  onDelete,
}: ViewDetentionPopupProps) => {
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

  const getReleaseStatus = (releaseDay?: string) => {
    if (!releaseDay) {
      return <Badge variant="destructive" className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0">In Custody</Badge>;
    }
    return <Badge variant="secondary" className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Released</Badge>;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
        <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-purple-600  -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <UserCircle className="w-6 h-6" />
            Detention Record Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this detention
          </DialogDescription>
        
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
          </div>
        ) : detentionData ? (
          <div className="space-y-6 py-4">
            {/* Detention Header */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Hash className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Detention Number</p>
                    <p className="text-xl font-bold text-gray-900">{detentionData.detention_number}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-gray-100">ID: #{detentionData.id}</Badge>
                  {detentionData.is_deleted ? (
                    <Badge variant="destructive" className="bg-gray-500">Deleted</Badge>
                  ) : (
                    <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-4">
                <UserCircle className="w-5 h-5 text-blue-600" />
                Personal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Full Name</p>
                  <p className="font-medium flex items-center gap-1">
                    <User className="w-3 h-3 text-blue-600" />
                    {detentionData.full_name}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Mother's Name</p>
                  <p className="font-medium flex items-center gap-1">
                    <Baby className="w-3 h-3 text-blue-600" />
                    {detentionData.mothers_name}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Age / Gender</p>
                  <p className="font-medium">
                    {detentionData.age} • {getGenderBadge(detentionData.gender)}
                  </p>
                </div>
              </div>
            </div>

            {/* Detention Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-100">
                <p className="text-xs text-gray-500 mb-1">Detention Reason</p>
                <p className="font-medium">{detentionData.detention_reason}</p>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                <p className="text-xs text-gray-500 mb-1">Detention Location</p>
                <p className="font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-green-600" />
                  {detentionData.detention_location}
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-100">
                <p className="text-xs text-gray-500 mb-1">Cell Number</p>
                <p className="font-medium flex items-center gap-1">
                  <DoorOpen className="w-3 h-3 text-purple-600" />
                  {detentionData.cell_number || "Not assigned"}
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-100">
                <p className="text-xs text-gray-500 mb-1">Case ID</p>
                <p className="font-medium">
                  <Badge variant="outline" className="bg-cyan-100 text-cyan-700 border-cyan-200">
                    #{detentionData.case_id}
                  </Badge>
                </p>
              </div>
            </div>

            {/* Address */}
            {detentionData.address && (
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Home className="w-3 h-3 text-gray-600" />
                  Address
                </p>
                <p className="font-medium">{detentionData.address}</p>
              </div>
            )}

            {/* Medical & Legal Information */}
            {(detentionData.medical_condition || detentionData.lawyer_name || detentionData.lawyer_contact) && (
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg border border-rose-100">
                <h3 className="font-medium text-gray-900 mb-3">Medical & Legal</h3>
                <div className="space-y-2">
                  {detentionData.medical_condition && (
                    <p className="text-sm flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-rose-600" />
                      {detentionData.medical_condition}
                    </p>
                  )}
                  {detentionData.lawyer_name && (
                    <p className="text-sm flex items-center gap-2">
                      <Scale className="w-4 h-4 text-rose-600" />
                      {detentionData.lawyer_name}
                    </p>
                  )}
                  {detentionData.lawyer_contact && (
                    <p className="text-sm flex items-center gap-2">
                      <Phone className="w-4 h-4 text-rose-600" />
                      {detentionData.lawyer_contact}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            {detentionData.description && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Description
                </p>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 whitespace-pre-wrap">
                  {detentionData.description}
                </p>
              </div>
            )}

            {/* Dates */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-600" />
                Important Dates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Arrested Day</p>
                  <p className="font-medium">{formatDate(detentionData.arrested_day)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Release Day</p>
                  <p className="font-medium">{formatDate(detentionData.release_day)}</p>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-gray-500">Release Status:</p>
              {getReleaseStatus(detentionData.release_day)}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-500">No detention data available</p>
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
              disabled={!detentionData || isLoading}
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
              disabled={!detentionData || isLoading}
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

export default ViewDetentionPopup;