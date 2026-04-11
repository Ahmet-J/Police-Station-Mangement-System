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
  FileText,
  User,
  Briefcase,
  Hash,
  Pencil,
  Trash2,
  Loader2,
  X,
  Eye,
  Calendar,
} from "lucide-react";

interface Report {
  id: number;
  report_number: string;
  title: string;
  details: string;
  report_type: string;
  full_name: string;
  reporter_type: string;
  case_id: number;
  createdAt?: string;
}

interface ViewReportPopupProps {
  open: boolean;
  onClose: () => void;
  reportData: Report | null;
  isLoading: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const ViewReportPopup = ({
  open,
  onClose,
  reportData,
  isLoading,
  onEdit,
  onDelete,
}: ViewReportPopupProps) => {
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

  const getReportTypeBadge = (type?: string) => {
    const t = type?.toLowerCase();
    if (t === "incident") return <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0">Incident</Badge>;
    if (t === "investigation") return <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">Investigation</Badge>;
    if (t === "daily") return <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">Daily</Badge>;
    if (t === "monthly") return <Badge className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">Monthly</Badge>;
    return <Badge variant="outline">{type || "N/A"}</Badge>;
  };

  const getReporterTypeBadge = (type?: string) => {
    const t = type?.toLowerCase();
    if (t === "officer") return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Officer</Badge>;
    if (t === "civilian") return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Civilian</Badge>;
    if (t === "witness") return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Witness</Badge>;
    return <Badge variant="outline">{type || "N/A"}</Badge>;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
       <DialogOverlay className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300 rounded">
        <DialogHeader className="bg-gradient-to-r from-purple-600  -mx-6 -mt-6 px-6 py-4 rounded">
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <FileText className="w-6 h-6" />
            Report Details
          </DialogTitle>
          <DialogDescription className="text-purple-100">
            Complete information about this report
          </DialogDescription>
        
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
          </div>
        ) : reportData ? (
          <div className="space-y-6 py-4">
            {/* Report Header */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Hash className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Report Number</p>
                    <p className="text-xl font-bold text-gray-900">{reportData.report_number}</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-gray-100">ID: #{reportData.id}</Badge>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-600" />
                Title
              </p>
              <p className="text-lg font-semibold text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-100">
                {reportData.title}
              </p>
            </div>

            {/* Details */}
            {reportData.details && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Details
                </p>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-100 whitespace-pre-wrap">
                  {reportData.details}
                </p>
              </div>
            )}

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                <p className="text-xs text-gray-500 mb-1">Full Name</p>
                <p className="font-medium flex items-center gap-1">
                  <User className="w-3 h-3 text-blue-600" />
                  {reportData.full_name}
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                <p className="text-xs text-gray-500 mb-1">Case ID</p>
                <p className="font-medium">
                  <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                    #{reportData.case_id}
                  </Badge>
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-100">
                <p className="text-xs text-gray-500 mb-1">Report Type</p>
                <p className="font-medium">{getReportTypeBadge(reportData.report_type)}</p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-100">
                <p className="text-xs text-gray-500 mb-1">Reporter Type</p>
                <p className="font-medium">{getReporterTypeBadge(reportData.reporter_type)}</p>
              </div>
            </div>

            {/* Timestamps */}
            {reportData.createdAt && (
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-gray-600" />
                  Created
                </p>
                <p className="font-medium">{formatDate(reportData.createdAt)}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-500">No report data available</p>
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
              disabled={!reportData || isLoading}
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
              disabled={!reportData || isLoading}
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

export default ViewReportPopup;