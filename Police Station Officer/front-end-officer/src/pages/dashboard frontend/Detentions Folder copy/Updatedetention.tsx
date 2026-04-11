import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getonedetentionfn, resetgetonedetention } from "@/Redux/slice/dashboard backend/Detention Folder/Getonedetention";
import { updatedetentionFn, resetUpdatedetention } from "@/Redux/slice/dashboard backend/Detention Folder/Updatedetention";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

interface DetentionFormData {
  detention_number: string;
  full_name: string;
  mothers_name: string;
  age: string;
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
  case_id: string;
}

interface DetentionData {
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
}

const Updatedetention = () => {
  const [formData, setFormData] = useState<DetentionFormData>({
    detention_number: "",
    full_name: "",
    mothers_name: "",
    age: "",
    gender: "",
    address: "",
    arrested_day: "",
    release_day: "",
    detention_reason: "",
    detention_location: "",
    cell_number: "",
    description: "",
    medical_condition: "",
    lawyer_name: "",
    lawyer_contact: "",
    case_id: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams();

  const getonedetentionState = useSelector((state: RootState) => state.getonedetention);
  const updatedetentionState = useSelector((state: RootState) => state.updatedetention);
  
  const toastId = "updateDetention";

  useEffect(() => {
    if (id) dispatch(getonedetentionfn(id));
    return () => { dispatch(resetgetonedetention()); };
  }, [dispatch, id]);

  useEffect(() => {
    if (getonedetentionState.data && getonedetentionState.isSuccess) {
      const d = getonedetentionState.data as DetentionData;
      setFormData({
        detention_number: d.detention_number || "",
        full_name: d.full_name || "",
        mothers_name: d.mothers_name || "",
        age: d.age?.toString() || "",
        gender: d.gender || "",
        address: d.address || "",
        arrested_day: d.arrested_day?.slice(0, 16) || "",
        release_day: d.release_day?.slice(0, 16) || "",
        detention_reason: d.detention_reason || "",
        detention_location: d.detention_location || "",
        cell_number: d.cell_number || "",
        description: d.description || "",
        medical_condition: d.medical_condition || "",
        lawyer_name: d.lawyer_name || "",
        lawyer_contact: d.lawyer_contact || "",
        case_id: d.case_id?.toString() || "",
      });
    }
  }, [getonedetentionState.data, getonedetentionState.isSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      id: Number(id),
      ...formData,
      age: Number(formData.age),
      case_id: Number(formData.case_id),
      arrested_day: new Date(formData.arrested_day).toISOString(),
      release_day: formData.release_day ? new Date(formData.release_day).toISOString() : undefined,
    };

    dispatch(updatedetentionFn(data));
  };

  useEffect(() => {
    if (updatedetentionState.isLoading) toast.loading("Updating...", { id: toastId });
    if (updatedetentionState.isSuccess) {
      toast.success("Updated successfully", { id: toastId });
      navigate("/dashboard/detention");
      dispatch(resetUpdatedetention());
    }
    if (updatedetentionState.isError) {
      toast.error(updatedetentionState.message, { id: toastId });
      dispatch(resetUpdatedetention());
    }
  }, [updatedetentionState, dispatch, navigate]);

  if (getonedetentionState.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin dark:text-gray-400" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/detention")} className="dark:hover:bg-gray-800">
          <ArrowLeft className="dark:text-gray-400" />
        </Button>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Update Detention #{id}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="dark:bg-gray-800">
          <CardContent className="space-y-6 pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Detention Number *</Label>
                <Input name="detention_number" value={formData.detention_number} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Case ID *</Label>
                <Input name="case_id" type="number" value={formData.case_id} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Full Name *</Label>
                <Input name="full_name" value={formData.full_name} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Mother's Name *</Label>
                <Input name="mothers_name" value={formData.mothers_name} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Age *</Label>
                <Input name="age" type="number" value={formData.age} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Gender</Label>
                <Select value={formData.gender} onValueChange={(v) => setFormData({...formData, gender: v})}>
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Detention Reason *</Label>
                <Input name="detention_reason" value={formData.detention_reason} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Detention Location *</Label>
                <Input name="detention_location" value={formData.detention_location} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Cell Number</Label>
                <Input name="cell_number" value={formData.cell_number} onChange={handleChange} className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Address</Label>
                <Input name="address" value={formData.address} onChange={handleChange} className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Arrested Day *</Label>
                <Input name="arrested_day" type="datetime-local" value={formData.arrested_day} onChange={handleChange} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Release Day</Label>
                <Input name="release_day" type="datetime-local" value={formData.release_day} onChange={handleChange} className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="dark:text-gray-300">Description *</Label>
              <Textarea name="description" value={formData.description} onChange={handleChange} rows={3} required className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => navigate("/dashboard/detention")} className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                Cancel
              </Button>
              <Button type="submit" disabled={updatedetentionState.isLoading}>
                <Save className="mr-2 h-4 w-4" />
                {updatedetentionState.isLoading ? "Updating..." : "Update"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Updatedetention;