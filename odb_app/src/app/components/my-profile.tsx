import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  User,
  Lock,
  ShieldCheck,
  FileText,
  LogOut,
  ChevronRight,
  Camera,
} from "lucide-react";

export function MyProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    firstName: "John",
    lastName: "Doe",
    phoneNumber: "+1234567890",
    profileImage: "",
    accountLocked: false,
    onlineTransactions: true,
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser((prev) => ({ ...prev, ...parsedUser }));
    }
  }, []);

  const toggleAccountLock = () => {
    const newLockState = !user.accountLocked;
    setUser((prev) => ({ ...prev, accountLocked: newLockState }));
    localStorage.setItem(
      "user",
      JSON.stringify({ ...user, accountLocked: newLockState })
    );
  };

  const toggleOnlineTransactions = () => {
    const newState = !user.onlineTransactions;
    setUser((prev) => ({ ...prev, onlineTransactions: newState }));
    localStorage.setItem(
      "user",
      JSON.stringify({ ...user, onlineTransactions: newState })
    );
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/register");
    }
  };

  const menuItems = [
    {
      icon: User,
      label: "Personal Information",
      action: () => navigate("/profile/personal-information"),
    },
    {
      icon: Lock,
      label: "Change Password",
      action: () => navigate("/profile/change-password"),
    },
    {
      icon: FileText,
      label: "Terms of Use",
      action: () => navigate("/terms"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-8 pb-12">
        <h1 className="text-2xl text-white mb-6">My Profile</h1>

        {/* Profile Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-white text-2xl">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
              ) : (
                <User className="w-10 h-10" />
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-3 h-3 text-primary" />
            </button>
          </div>
          <div className="text-white">
            <h2 className="text-xl mb-1">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-white/80 text-sm">{user.phoneNumber}</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-6">
        {/* Security Settings */}
        <div className="bg-card rounded-2xl p-4 mb-6 shadow-sm">
          <h3 className="font-medium mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            Security Settings
          </h3>

          <div className="space-y-4">
            {/* Lock Account */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Lock Account</p>
                <p className="text-sm text-muted-foreground">
                  Temporarily disable account access
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.accountLocked}
                  onChange={toggleAccountLock}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            {/* Online Transactions */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Online Transactions</p>
                <p className="text-sm text-muted-foreground">
                  Enable or disable online transactions
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.onlineTransactions}
                  onChange={toggleOnlineTransactions}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-card rounded-2xl overflow-hidden mb-6 shadow-sm">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center justify-between p-4 hover:bg-accent transition-colors ${
                  index < menuItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 py-4 bg-destructive/10 text-destructive rounded-xl hover:bg-destructive/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
