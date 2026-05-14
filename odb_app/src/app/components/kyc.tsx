import { useState } from "react";
import { useNavigate } from "react-router";
import { Camera, Upload } from "lucide-react";

export function KYC() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    profileImage: "",
    firstName: "",
    lastName: "",
    address: "",
    personalCard: "",
    customerWithCard: "",
    faceScanning: "",
  });

  const handleFileChange = (field: string) => {
    // Simulate file upload
    setFormData((prev) => ({
      ...prev,
      [field]: "uploaded_file.jpg",
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.address) {
      alert("Please fill in all required fields");
      return;
    }

    // Update user data
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    localStorage.setItem(
      "user",
      JSON.stringify({
        ...userData,
        ...formData,
        kycCompleted: true,
      })
    );

    // Create initial account data
    localStorage.setItem(
      "account",
      JSON.stringify({
        accountNumber: "1234567890",
        balance: 5000.0,
      })
    );

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-accent/20 p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <img src={'../../assets/logo.png'} alt="ODB Logo" className="h-16 mx-auto mb-4" />
          <h1 className="text-2xl text-foreground">KYC Verification</h1>
          <p className="text-muted-foreground mt-2">
            Complete your profile to get started
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full ${
                s <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl">Personal Information</h2>

              {/* Profile Image */}
              <div>
                <label className="block text-sm mb-2">Profile Image</label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                    {formData.profileImage ? (
                      <Camera className="w-8 h-8 text-primary" />
                    ) : (
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleFileChange("profileImage")}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80"
                  >
                    Upload Photo
                  </button>
                </div>
              </div>

              {/* First Name */}
              <div>
                <label className="block text-sm mb-2">First Name *</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  placeholder="Enter your first name"
                  className="w-full px-4 py-3 bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm mb-2">Last Name *</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  placeholder="Enter your last name"
                  className="w-full px-4 py-3 bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm mb-2">Address *</label>
                <textarea
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Enter your address"
                  rows={3}
                  className="w-full px-4 py-3 bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl">Identity Verification</h2>

              {/* Personal Card */}
              <div>
                <label className="block text-sm mb-2">
                  Upload Personal Card (ID/Passport)
                </label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                  {formData.personalCard ? (
                    <div className="text-primary">✓ Card Uploaded</div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-4">
                        Upload your ID or Passport
                      </p>
                      <button
                        type="button"
                        onClick={() => handleFileChange("personalCard")}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                      >
                        Choose File
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Customer with Personal Card */}
              <div>
                <label className="block text-sm mb-2">
                  Upload Photo with Your ID
                </label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                  {formData.customerWithCard ? (
                    <div className="text-primary">✓ Photo Uploaded</div>
                  ) : (
                    <>
                      <Camera className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-4">
                        Take a selfie holding your ID
                      </p>
                      <button
                        type="button"
                        onClick={() => handleFileChange("customerWithCard")}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                      >
                        Take Photo
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl">Face Scanning</h2>

              {/* Face Scanning */}
              <div className="border-2 border-dashed border-border rounded-xl p-12 text-center">
                {formData.faceScanning ? (
                  <div>
                    <div className="text-primary text-6xl mb-4">✓</div>
                    <p className="text-lg">Face Scan Complete</p>
                  </div>
                ) : (
                  <>
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full border-4 border-primary flex items-center justify-center">
                      <Camera className="w-16 h-16 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">
                      Position your face in the center and press scan
                    </p>
                    <button
                      type="button"
                      onClick={() => handleFileChange("faceScanning")}
                      className="px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90"
                    >
                      Start Face Scan
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 py-3 bg-muted text-foreground rounded-xl hover:bg-muted/80"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90"
              >
                Complete KYC
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
