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
  Calendar,
  Clock,
  Pencil,
  Trash2,
  Loader2,
  X,
  Hash,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface DepartmentData {
  id: number;
  name: string;
  location: string;
  createdAt?: string;
  updatedAt?: string;
  is_deleted?: boolean;
}

interface ViewDepartmentPopupProps {
  open: boolean;
  onClose: () => void;
  department: DepartmentData | null;
  isLoading: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewDepartmentPopup = ({
  open,
  onClose,
  department,
  isLoading,
  onEdit,
  onDelete,
}: ViewDepartmentPopupProps) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-purple-600 to-pink-600 -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Building2 className="w-6 h-6" />
            Department Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this department
          </DialogDescription>
        
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
          </div>
        ) : department ? (
          <div className="space-y-6 py-4">
            {/* Department ID Card */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
              <div className="flex items-center gap-3">
                <Hash className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm text-gray-500">Department ID</p>
                  <p className="text-2xl font-bold text-gray-900">#{department.id}</p>
                </div>
              </div>
            </div>

            {/* Department Name */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-600" />
                Department Name
              </p>
              <p className="text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-100">
                {department.name || "Unnamed"}
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-600" />
                Location
              </p>
              <p className="text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-100">
                {department.location ? (
                  <span className="flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" />
                    {department.location}
                  </span>
                ) : (
                  <span className="text-gray-400">No location specified</span>
                )}
              </p>
            </div>

            {/* Status */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-gray-600" />
                Status
              </h3>
              <div className="flex items-center gap-2">
                {department.is_deleted ? (
                  <>
                    <Badge variant="destructive" className="bg-gray-500">Deleted</Badge>
                    <span className="flex items-center gap-1 text-red-600 text-sm">
                      <XCircle size={14} /> Inactive
                    </span>
                  </>
                ) : (
                  <>
                    <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Active</Badge>
                    <span className="flex items-center gap-1 text-green-600 text-sm">
                      <CheckCircle size={14} /> Active
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Timestamps */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-600" />
                Timestamps
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Created</p>
                  <p className="text-sm font-medium">
                    {formatDate(department.createdAt)}
                  </p>
                </div>
                {department.updatedAt && department.updatedAt !== department.createdAt && (
                  <div>
                    <p className="text-xs text-gray-500">Last Updated</p>
                    <p className="text-sm font-medium">
                      {formatDate(department.updatedAt)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Metadata */}
            <div className="text-xs text-gray-400 border-t pt-2">
              <p>Department #{department.id}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-500">No department data available</p>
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
              disabled={!department || isLoading}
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
              disabled={!department || isLoading}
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

export default ViewDepartmentPopup;