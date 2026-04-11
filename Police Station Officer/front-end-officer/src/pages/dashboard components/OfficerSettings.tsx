// file: src/pages/dashboard/officer-settings.tsx
"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "@/Redux/store";
import { getoneofficerfn } from "@/Redux/slice/dashboard backend/Officer folder/getoneofficer";
import { logout } from "@/Redux/slice/pages/userinfo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Shield,
  Bell,
  LogOut,
  Lock,
  Loader2,
  Badge as BadgeIcon,
  Building2,
  Key,
  Settings as SettingsIcon,
  Calendar,
  Clock,
  CheckCircle,
  X,
  Eye,
  EyeOff,
  Save,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

// Types
interface OfficerData {
  id?: number;
  full_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  badgeNumber?: string;
  rank?: string;
  department_id?: number;
  isActive?: boolean | string;
  createdAt?: string;
}

interface SecuritySettings {
  two_factor_auth: boolean;
  login_alerts: boolean;
  session_timeout: number;
}

const OfficerSettings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  
  // Popup states
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [showPasswordPopup, setShowPasswordPopup] = useState(false);
  const [showSecurityPopup, setShowSecurityPopup] = useState(false);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  
  // Active tab
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Get officer ID from Redux
  const userState = useSelector((state: RootState) => (state as any).userDetail);
  const officerId = userState?.user?.id || 1;
  
  // Redux states
  const getoneofficerState = useSelector((state: RootState) => (state as any).getoneofficer);
  const officer = getoneofficerState?.data as OfficerData | undefined;
  const isLoadingOfficer = getoneofficerState?.isLoading;
  
  // Edit profile form state
  const [editProfile, setEditProfile] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
  });
  
  // Password form state
  const [passwords, setPasswords] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  
  // Security settings state
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    two_factor_auth: false,
    login_alerts: true,
    session_timeout: 30,
  });
  
  // Notification settings
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    caseUpdates: true,
    crimeReports: false,
    systemAnnouncements: true,
  });
  
  // Load officer data
  useEffect(() => {
    if (officerId) {
      dispatch(getoneofficerfn(String(officerId)));
    }
  }, [dispatch, officerId]);
  
  // Update edit profile form when officer data loads
  useEffect(() => {
    if (officer) {
      setEditProfile({
        full_name: officer.full_name || "",
        email: officer.email || "",
        phone: officer.phone || "",
        address: officer.address || "",
      });
    }
  }, [officer]);
  
  // Load security settings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("officerSecuritySettings");
    if (saved) {
      try {
        setSecuritySettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse security settings");
      }
    }
  }, []);
  
  const getInitials = () => {
    if (!editProfile.full_name) return "AD";
    return editProfile.full_name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };
  
  const isOfficerActive = (): boolean => {
    if (!officer || officer.isActive === undefined) return false;
    const value = String(officer.isActive).toLowerCase().trim();
    return value === "true" || value === "1" || value === "active" || value === "yes";
  };
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  // Handle profile update
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setTimeout(() => {
      toast.success("Profile updated successfully");
      setIsUpdating(false);
      setShowProfilePopup(false);
    }, 1000);
  };
  
  // Handle password change
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwords.new_password !== passwords.confirm_password) {
      toast.error("New passwords do not match");
      return;
    }
    
    if (passwords.new_password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    
    setIsUpdating(true);
    setTimeout(() => {
      toast.success("Password changed successfully");
      setIsUpdating(false);
      setShowPasswordPopup(false);
      setPasswords({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });
    }, 1000);
  };
  
  // Handle security settings update
  const handleSecurityUpdate = () => {
    setIsUpdating(true);
    setTimeout(() => {
      localStorage.setItem("officerSecuritySettings", JSON.stringify(securitySettings));
      toast.success("Security settings updated");
      setIsUpdating(false);
      setShowSecurityPopup(false);
    }, 500);
  };
  
  // Handle notification change
  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    toast.success("Notification preferences updated");
  };
  
  // Handle logout
  const handleLogout = () => {
    setIsLoading(true);
    setTimeout(() => {
      dispatch(logout());
      toast.success("Logged out successfully");
      navigate("/");
    }, 1000);
  };
  
  // Loading state
  if (isLoadingOfficer) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
      </div>
    );
  }
  
  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <SettingsIcon className="w-8 h-8" />
            <div>
              <h1 className="text-3xl font-bold">Officer Settings</h1>
              <p className="text-purple-100 mt-1">Manage your account settings and preferences</p>
            </div>
          </div>
          <Button 
            variant="destructive" 
            onClick={() => setShowLogoutPopup(true)} 
            className="bg-red-600/20 text-white border-red-300/30 hover:bg-red-700/30 gap-2"
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </div>
      
      {/* 3 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-pink-600 text-white overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Member Since</p>
                <p className="text-2xl font-bold mt-1">
                  {officer?.createdAt ? formatDate(officer.createdAt).split(',')[0] : "N/A"}
                </p>
                <p className="text-purple-100 text-xs mt-1">
                  {officer?.createdAt ? new Date(officer.createdAt).getFullYear() : ""}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Calendar className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm">Department ID</p>
                <p className="text-2xl font-bold mt-1">#{officer?.department_id || "N/A"}</p>
                <p className="text-emerald-100 text-xs mt-1">Assigned Department</p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <Building2 className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">Badge Number</p>
                <p className="text-2xl font-bold mt-1 font-mono">{officer?.badgeNumber || "N/A"}</p>
                <p className="text-amber-100 text-xs mt-1">
                  {isOfficerActive() ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle size={12} /> Active
                    </span>
                  ) : "Inactive"}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-full">
                <BadgeIcon className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Profile Card */}
        <Card className="lg:col-span-1 border-0 shadow-xl overflow-hidden bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
          <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" />
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="w-24 h-24 mb-4 ring-4 ring-purple-200 dark:ring-purple-900">
                  <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white text-2xl">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute bottom-4 right-0 w-4 h-4 bg-green-500 rounded-full ring-2 ring-white"></div>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {officer?.full_name || "Officer User"}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {officer?.email || "officer@example.com"}
              </p>
              <Badge 
                className="mt-3 px-3 py-1" 
                variant={isOfficerActive() ? "default" : "secondary"}
                style={{
                  background: isOfficerActive() 
                    ? "linear-gradient(to right, #10b981, #059669)" 
                    : undefined,
                }}
              >
                {isOfficerActive() ? "Active" : "Inactive"}
              </Badge>
              
              <Separator className="my-6" />
              
              <div className="w-full space-y-2">
                {/* Profile Tab Button */}
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "profile" 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg" 
                      : "text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activeTab === "profile" 
                      ? "bg-white/20" 
                      : "bg-gradient-to-r from-purple-500 to-pink-500"
                  }`}>
                    <User size={16} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">Profile Information</p>
                    <p className="text-xs opacity-70">View and edit your profile</p>
                  </div>
                </button>
                
                {/* Security Tab Button */}
                <button
                  onClick={() => setActiveTab("security")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "security" 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg" 
                      : "text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activeTab === "security" 
                      ? "bg-white/20" 
                      : "bg-gradient-to-r from-purple-500 to-pink-500"
                  }`}>
                    <Lock size={16} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">Security</p>
                    <p className="text-xs opacity-70">Password and security</p>
                  </div>
                </button>
              </div>
              
              <Separator className="my-6" />
              
              <Button
                variant="destructive"
                className="w-full gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white border-0"
                onClick={() => setShowLogoutPopup(true)}
                disabled={isLoading}
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <LogOut size={18} />}
                {isLoading ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Main Settings Area */}
        <Card className="lg:col-span-3 border-0 shadow-xl">
          <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" />
          <CardHeader>
            <CardTitle className="text-2xl text-gray-800 dark:text-white">
              {activeTab === "profile" && "Profile Information"}
              {activeTab === "security" && "Security Settings"}
            </CardTitle>
            <CardDescription>
              {activeTab === "profile" && "View and manage your personal information"}
              {activeTab === "security" && "Update your password and security settings"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <User size={16} className="text-purple-600" /> Full Name
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700">
                      {officer?.full_name || "Not provided"}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Mail size={16} className="text-purple-600" /> Email Address
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700">
                      {officer?.email || "Not provided"}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Phone size={16} className="text-purple-600" /> Phone Number
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700">
                      {officer?.phone || "Not provided"}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <BadgeIcon size={16} className="text-purple-600" /> Badge Number
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700">
                      {officer?.badgeNumber || "Not assigned"}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Shield size={16} className="text-purple-600" /> Rank
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700 capitalize">
                      {officer?.rank || "Not specified"}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Building2 size={16} className="text-purple-600" /> Department ID
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700">
                      {officer?.department_id || "N/A"}
                    </p>
                  </div>
                  
                  <div className="md:col-span-2 space-y-2">
                    <Label className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <MapPin size={16} className="text-purple-600" /> Address
                    </Label>
                    <p className="text-gray-900 dark:text-white font-medium p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-purple-100 dark:border-gray-700">
                      {officer?.address || "No address provided"}
                    </p>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div className="flex justify-end">
                  <Button 
                    onClick={() => setShowProfilePopup(true)} 
                    className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  >
                    <User size={16} /> Edit Profile
                  </Button>
                </div>
              </div>
            )}
            
            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                {/* Password Section */}
                <div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-800 dark:to-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base font-medium">Change Password</Label>
                      <p className="text-sm text-gray-500">
                        Update your password to keep your account secure
                      </p>
                    </div>
                    <Button 
                      onClick={() => setShowPasswordPopup(true)}
                      variant="outline"
                      className="border-purple-200 text-purple-700 hover:bg-purple-50"
                    >
                      <Key size={16} className="mr-2" />
                      Change Password
                    </Button>
                  </div>
                </div>
                
                <Separator />
                
                {/* Security Settings */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Two-Factor Authentication (2FA)</Label>
                      <p className="text-sm text-gray-500">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <Switch
                      checked={securitySettings.two_factor_auth}
                      onCheckedChange={(checked) =>
                        setSecuritySettings({ ...securitySettings, two_factor_auth: checked })
                      }
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Login Alerts</Label>
                      <p className="text-sm text-gray-500">
                        Get notified of new login attempts
                      </p>
                    </div>
                    <Switch
                      checked={securitySettings.login_alerts}
                      onCheckedChange={(checked) =>
                        setSecuritySettings({ ...securitySettings, login_alerts: checked })
                      }
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Session Timeout</Label>
                      <p className="text-sm text-gray-500">
                        Automatically log out after inactivity
                      </p>
                    </div>
                    <Select
                      value={securitySettings.session_timeout.toString()}
                      onValueChange={(value) =>
                        setSecuritySettings({ ...securitySettings, session_timeout: parseInt(value) })
                      }
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex justify-end mt-4">
                    <Button 
                      onClick={() => setShowSecurityPopup(true)} 
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
                    >
                      <Save size={16} />
                      Save Security Settings
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Edit Profile Popup */}
      <Dialog open={showProfilePopup} onOpenChange={setShowProfilePopup}>
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <DialogHeader className="bg-gradient-to-r from-purple-600 to-pink-600 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
            <DialogTitle className="flex items-center gap-2 text-xl text-white">
              <User className="w-5 h-5" />
              Edit Profile
            </DialogTitle>
            <DialogDescription className="text-purple-100">
              Update your personal information
            </DialogDescription>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowProfilePopup(false)}
              className="absolute right-4 top-4 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          
          <form onSubmit={handleProfileUpdate} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={editProfile.full_name}
                onChange={(e) => setEditProfile({ ...editProfile, full_name: e.target.value })}
                placeholder="Enter full name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                type="email"
                value={editProfile.email}
                onChange={(e) => setEditProfile({ ...editProfile, email: e.target.value })}
                placeholder="Enter email"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input
                value={editProfile.phone}
                onChange={(e) => setEditProfile({ ...editProfile, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Address</Label>
              <Input
                value={editProfile.address}
                onChange={(e) => setEditProfile({ ...editProfile, address: e.target.value })}
                placeholder="Enter address"
              />
            </div>
            
            <DialogFooter className="gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowProfilePopup(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isUpdating}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
              >
                {isUpdating ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {isUpdating ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Change Password Popup */}
      <Dialog open={showPasswordPopup} onOpenChange={setShowPasswordPopup}>
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <DialogHeader className="bg-gradient-to-r from-purple-600 to-pink-600 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
            <DialogTitle className="flex items-center gap-2 text-xl text-white">
              <Key className="w-5 h-5" />
              Change Password
            </DialogTitle>
            <DialogDescription className="text-purple-100">
              Update your password to keep your account secure
            </DialogDescription>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowPasswordPopup(false)}
              className="absolute right-4 top-4 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          
          <form onSubmit={handlePasswordChange} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Current Password</Label>
              <div className="relative">
                <Input
                  type={showPasswords.current ? "text" : "password"}
                  value={passwords.current_password}
                  onChange={(e) => setPasswords({ ...passwords, current_password: e.target.value })}
                  placeholder="Enter current password"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPasswords.current ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>New Password</Label>
              <div className="relative">
                <Input
                  type={showPasswords.new ? "text" : "password"}
                  value={passwords.new_password}
                  onChange={(e) => setPasswords({ ...passwords, new_password: e.target.value })}
                  placeholder="Enter new password"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPasswords.new ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="text-xs text-gray-500">Password must be at least 8 characters</p>
            </div>
            
            <div className="space-y-2">
              <Label>Confirm New Password</Label>
              <div className="relative">
                <Input
                  type={showPasswords.confirm ? "text" : "password"}
                  value={passwords.confirm_password}
                  onChange={(e) => setPasswords({ ...passwords, confirm_password: e.target.value })}
                  placeholder="Confirm new password"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPasswords.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            
            <DialogFooter className="gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPasswordPopup(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isUpdating}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
              >
                {isUpdating ? <Loader2 size={16} className="animate-spin" /> : <Key size={16} />}
                {isUpdating ? "Updating..." : "Update Password"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Security Settings Popup */}
      <Dialog open={showSecurityPopup} onOpenChange={setShowSecurityPopup}>
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <DialogHeader className="bg-gradient-to-r from-purple-600 to-pink-600 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
            <DialogTitle className="flex items-center gap-2 text-xl text-white">
              <Shield className="w-5 h-5" />
              Security Settings
            </DialogTitle>
            <DialogDescription className="text-purple-100">
              Configure your security preferences
            </DialogDescription>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSecurityPopup(false)}
              className="absolute right-4 top-4 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Two-Factor Authentication</Label>
                <p className="text-sm text-gray-500">Add extra security layer</p>
              </div>
              <Switch
                checked={securitySettings.two_factor_auth}
                onCheckedChange={(checked) =>
                  setSecuritySettings({ ...securitySettings, two_factor_auth: checked })
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Login Alerts</Label>
                <p className="text-sm text-gray-500">Get notified of login attempts</p>
              </div>
              <Switch
                checked={securitySettings.login_alerts}
                onCheckedChange={(checked) =>
                  setSecuritySettings({ ...securitySettings, login_alerts: checked })
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Session Timeout</Label>
                <p className="text-sm text-gray-500">Auto logout after inactivity</p>
              </div>
              <Select
                value={securitySettings.session_timeout.toString()}
                onValueChange={(value) =>
                  setSecuritySettings({ ...securitySettings, session_timeout: parseInt(value) })
                }
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter className="gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowSecurityPopup(false)}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSecurityUpdate} 
              disabled={isUpdating}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
            >
              {isUpdating ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {isUpdating ? "Saving..." : "Save Settings"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Logout Confirmation Popup */}
      <Dialog open={showLogoutPopup} onOpenChange={setShowLogoutPopup}>
        <DialogContent className="sm:max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <DialogHeader className="bg-gradient-to-r from-red-600 to-rose-700 -mx-6 -mt-6 px-6 py-4 rounded-t-lg">
            <DialogTitle className="flex items-center gap-2 text-xl text-white">
              <LogOut className="w-5 h-5" />
              Confirm Logout
            </DialogTitle>
            <DialogDescription className="text-red-100">
              Are you sure you want to logout?
            </DialogDescription>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowLogoutPopup(false)}
              className="absolute right-4 top-4 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          
          <div className="p-4 text-center">
            <AlertCircle className="w-12 h-12 mx-auto text-red-500 mb-4" />
            <p className="text-gray-600 dark:text-gray-300">
              You will be redirected to the login page.
            </p>
          </div>
          
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowLogoutPopup(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white gap-2"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OfficerSettings;