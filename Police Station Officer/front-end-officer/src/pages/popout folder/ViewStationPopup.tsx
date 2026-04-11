import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { getonestationfn } from "@/Redux/slice/Dashboard back/Station folder/Getonestation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  Hash,
  Pencil,
  Trash2,
  Loader2,
  X,
  Calendar,
  Home,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Station {
  id: number;
  name: string;
  location: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  chief_officer_id?: number | null;
  department_id?: number | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface ViewStationPopupProps {
  open: boolean;
  onClose: () => void;
  stationId: number | null;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewStationPopup = ({
  open,
  onClose,
  stationId,
  onEdit,
  onDelete,
}: ViewStationPopupProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const getonestationState = useSelector((state: RootState) => (state as any).getonestation);
  
  const stationData = getonestationState?.data as Station | null;
  const isLoading = getonestationState?.isLoading;

  useEffect(() => {
    if (open && stationId) {
      dispatch(getonestationfn(stationId.toString()));
    }
  }, [open, stationId, dispatch]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not set";
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return "Invalid date";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-purple-600 to-pink-600 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Building2 className="w-6 h-6" />
            Station Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this station
          </DialogDescription>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
          </div>
        ) : stationData ? (
          <div className="space-y-6 py-4">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
              <div className="flex items-center gap-4">
                <Building2 className="w-12 h-12 text-purple-600" />
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">{stationData.name}</h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <Badge 
                      variant={stationData.isActive ? "default" : "secondary"} 
                      className={stationData.isActive ? "bg-gradient-to-r from-green-500 to-green-600 text-white border-0" : ""}
                    >
                      {stationData.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <Badge variant="outline" className="bg-gray-100">ID: #{stationData.id}</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-blue-600" />
                  Location
                </p>
                <p className="font-medium">{stationData.location}</p>
              </div>

              {stationData.address && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                  <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                    <Home className="w-3 h-3 text-green-600" />
                    Address
                  </p>
                  <p className="font-medium">{stationData.address}</p>
                </div>
              )}
            </div>

            {/* Contact Information */}
            {(stationData.phone || stationData.email) && (
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-100">
                <h3 className="font-medium text-gray-900 mb-3">Contact Information</h3>
                <div className="space-y-2">
                  {stationData.phone && (
                    <p className="text-sm flex items-center gap-2">
                      <Phone className="w-4 h-4 text-orange-600" />
                      {stationData.phone}
                    </p>
                  )}
                  {stationData.email && (
                    <p className="text-sm flex items-center gap-2">
                      <Mail className="w-4 h-4 text-orange-600" />
                      {stationData.email}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Assigned Officers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-100">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <User className="w-3 h-3 text-purple-600" />
                  Chief Officer
                </p>
                <p className="font-medium">
                  {stationData.chief_officer_id ? (
                    <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-200">
                      Officer #{stationData.chief_officer_id}
                    </Badge>
                  ) : (
                    <span className="text-gray-400">Not assigned</span>
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-100">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Hash className="w-3 h-3 text-cyan-600" />
                  Department
                </p>
                <p className="font-medium">
                  {stationData.department_id ? (
                    <Badge variant="outline" className="bg-cyan-100 text-cyan-700 border-cyan-200">
                      #{stationData.department_id}
                    </Badge>
                  ) : (
                    <span className="text-gray-400">Not assigned</span>
                  )}
                </p>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-gray-500">Status:</p>
              {stationData.isActive ? (
                <span className="flex items-center gap-1 text-green-600">
                  <CheckCircle size={16} /> Active
                </span>
              ) : (
                <span className="flex items-center gap-1 text-red-600">
                  <XCircle size={16} /> Inactive
                </span>
              )}
            </div>

            {/* Timestamps */}
            {(stationData.createdAt || stationData.updatedAt) && (
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  Timestamps
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stationData.createdAt && (
                    <div>
                      <p className="text-xs text-gray-500">Created</p>
                      <p className="text-sm font-medium">{formatDate(stationData.createdAt)}</p>
                    </div>
                  )}
                  {stationData.updatedAt && stationData.updatedAt !== stationData.createdAt && (
                    <div>
                      <p className="text-xs text-gray-500">Last Updated</p>
                      <p className="text-sm font-medium">{formatDate(stationData.updatedAt)}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-500">No station data available</p>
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
              disabled={!stationData || isLoading}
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
              disabled={!stationData || isLoading}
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

export default ViewStationPopup;