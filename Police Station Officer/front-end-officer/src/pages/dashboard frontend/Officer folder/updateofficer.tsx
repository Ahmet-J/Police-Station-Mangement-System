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
import { getoneofficerfn } from "@/Redux/slice/Dashboard back/Officer folder/getoneofficer";
import { updateofficerFn, resetUpdateofficer } from "@/Redux/slice/Dashboard back/Officer folder/updateofficer";
import { AppDispatch, RootState } from "@/Redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, User, Mail, Phone, Badge as BadgeIcon, MapPin, Save, Key, Shield, Loader2 } from "lucide-react";

const Updateofficer = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    address: "",
    rank: "",
    station_id: "",
    badgeNumber: "",
    department_id: "",
    phone: "",
    isActive: "true",
  });

  const [hasSubmitted, setHasSubmitted] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams();

  const getoneofficerState = useSelector((state: RootState) => state.getoneofficer);
  const updateofficerState = useSelector((state: RootState) => state.updateofficer);

  const toastId = "updateOfficer";

  // ✅ reset state marka page load
  useEffect(() => {
    dispatch(resetUpdateofficer());
  }, []);

  useEffect(() => {
    if (id) {
      dispatch(getoneofficerfn(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (getoneofficerState.data && getoneofficerState.isSuccess) {
      const officer: any = getoneofficerState.data;

      setFormData({
        full_name: officer.full_name || "",
        email: officer.email || "",
        password: "",
        address: officer.address || "",
        rank: officer.rank || "",
        station_id: officer.station_id || "",
        badgeNumber: officer.badgeNumber || "",
        department_id: officer.department_id?.toString() || "",
        phone: officer.phone || "",
        isActive: officer.isActive ? "true" : "false",
      });
    }
  }, [getoneofficerState.data, getoneofficerState.isSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setHasSubmitted(true); // ✅ muhiim

    if (!formData.full_name || !formData.email || !formData.badgeNumber) {
      toast.error("Please fill required fields");
      setHasSubmitted(false);
      return;
    }

    const data = {
      id,
      full_name: formData.full_name,
      email: formData.email,
      password: formData.password || undefined,
      address: formData.address || undefined,
      rank: formData.rank || undefined,
      station_id: formData.station_id || undefined,
      badgeNumber: formData.badgeNumber,
      department_id: formData.department_id ? Number(formData.department_id) : undefined,
      phone: formData.phone || undefined,
      isActive: formData.isActive === "true",
    };

    dispatch(updateofficerFn(data));
  };

  // ✅ toast logic clean
  useEffect(() => {
    if (!hasSubmitted) return;

    if (updateofficerState.isLoading) {
      toast.loading("Updating officer...", { id: toastId });
    }

    if (updateofficerState.isSuccess) {
      toast.success("Officer updated successfully", { id: toastId });
      setHasSubmitted(false);
      navigate("/dashboard/officer");
    }

    if (updateofficerState.isError) {
      toast.error(updateofficerState.message || "Error updating officer", { id: toastId });
      setHasSubmitted(false);
    }

  }, [
    hasSubmitted,
    updateofficerState.isLoading,
    updateofficerState.isSuccess,
    updateofficerState.isError
  ]);

  if (getoneofficerState.isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600 mx-auto" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/officer")}>
          <ArrowLeft />
        </Button>
        <h1 className="text-2xl font-bold">Update Officer</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Officer Info</CardTitle>
            <CardDescription>Edit officer</CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-2 gap-4">
            <Input name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Full name" />
            <Input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
            <Input name="badgeNumber" value={formData.badgeNumber} onChange={handleChange} placeholder="Badge" />
            <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />

            <Select value={formData.isActive} onValueChange={(v) => handleSelectChange("isActive", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Active</SelectItem>
                <SelectItem value="false">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <Input name="address" value={formData.address} onChange={handleChange} placeholder="Address" />

            <div className="col-span-2 flex justify-end gap-2">
              <Button type="button" onClick={() => navigate("/dashboard/officer")}>
                Cancel
              </Button>
              <Button type="submit" disabled={updateofficerState.isLoading}>
                {updateofficerState.isLoading ? "Saving..." : "Save"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default Updateofficer;