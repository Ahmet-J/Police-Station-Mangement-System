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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  User,
  Mail,
  Phone,
  Badge as BadgeIcon,
  MapPin,
  Shield,
  Building2,
  Calendar,
  Key,
  Pencil,
  Trash2,
  Loader2,
  X,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Officer {
  id?: number;
  full_name?: string;
  email?: string;
  password?: string;
  address?: string;
  rank?: string;
  station_id?: string;
  badgeNumber?: string;
  department_id?: number;
  phone?: string;
  isActive?: any;
  createdAt?: string;
  updatedAt?: string;
}

interface ViewOfficerPopupProps {
  open: boolean;
  onClose: () => void;
  officerData: Officer | null;
  isLoading: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewOfficerPopup = ({
  open,
  onClose,
  officerData,
  isLoading,
  onEdit,
  onDelete,
}: ViewOfficerPopupProps) => {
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

  const isOfficerActive = (): boolean => {
    if (!officerData || officerData.isActive === undefined) return false;
    const value = String(officerData.isActive).toLowerCase().trim();
    return value === "true" || value === "1" || value === "active" || value === "yes";
  };

  const getInitials = (): string => {
    if (!officerData?.full_name) return "OF";
    return officerData.full_name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <DialogHeader className="bg-gradient-to-r from-purple-600 to-violet-600 -mx-6 -mt-6 px-6 py-4 rounded-t-lg sticky top-0 z-10">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <User className="w-6 h-6" />
            Officer Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this officer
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
        ) : officerData ? (
          <div className="space-y-6 py-4">
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-100">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500">
                  <AvatarFallback className="bg-purple-100 text-purple-700 text-lg">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900">{officerData.full_name}</h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <Badge variant={isOfficerActive() ? "default" : "secondary"} 
                      className={isOfficerActive() ? "bg-gradient-to-r from-green-500 to-green-600 text-white border-0" : ""}>
                      {isOfficerActive() ? "Active" : "Inactive"}
                    </Badge>
                    <Badge variant="outline" className="bg-gray-100">ID: #{officerData.id}</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-blue-600" />
                  Email Address
                </p>
                <p className="font-medium">{officerData.email || "Not provided"}</p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-green-600" />
                  Phone Number
                </p>
                <p className="font-medium">{officerData.phone || "Not provided"}</p>
              </div>
            </div>

            {/* Professional Information */}
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-100">
              <h3 className="font-medium text-gray-900 mb-3">Professional Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <BadgeIcon className="w-3 h-3 text-orange-600" />
                    Badge Number
                  </p>
                  <p className="font-medium font-mono">{officerData.badgeNumber || "Not assigned"}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Shield className="w-3 h-3 text-orange-600" />
                    Rank
                  </p>
                  <p className="font-medium">
                    {officerData.rank ? (
                      <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200 capitalize">
                        {officerData.rank}
                      </Badge>
                    ) : "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-orange-600" />
                    Department ID
                  </p>
                  <p className="font-medium">
                    {officerData.department_id ? (
                      <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                        #{officerData.department_id}
                      </Badge>
                    ) : "Not assigned"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-600" />
                    Station ID
                  </p>
                  <p className="font-medium">{officerData.station_id || "Not assigned"}</p>
                </div>
              </div>
            </div>

            {/* Address */}
            {officerData.address && (
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-gray-600" />
                  Address
                </p>
                <p className="font-medium">{officerData.address}</p>
              </div>
            )}

            {/* Timestamps */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-medium text-gray-900 mb-3">Timestamps</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {officerData.createdAt && (
                  <div>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-600" />
                      Created
                    </p>
                    <p className="text-sm">{formatDate(officerData.createdAt)}</p>
                  </div>
                )}
                {officerData.updatedAt && officerData.updatedAt !== officerData.createdAt && (
                  <div>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-600" />
                      Last Updated
                    </p>
                    <p className="text-sm">{formatDate(officerData.updatedAt)}</p>
                  </div>
                )}
              </div>
            </div>

           
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-500">No officer data available</p>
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
              disabled={!officerData || isLoading}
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
              disabled={!officerData || isLoading}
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

export default ViewOfficerPopup;