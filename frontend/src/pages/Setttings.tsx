import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const Settings: React.FC = () => {
  const { toast } = useToast();

  const [pharmacyName, setPharmacyName] = useState("MediCloud Pharmacy");
  const [address, setAddress] = useState("123 Medical Ave, Accra");
  const [phone, setPhone] = useState("+233501234567");
  const [darkMode, setDarkMode] = useState(false);
  const [password, setPassword] = useState("");

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences were successfully updated.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Settings</h1>
      <p className="text-muted-foreground">
        Manage pharmacy and account settings
      </p>

      {/* Pharmacy Info */}
      <Card>
        <CardHeader>
          <CardTitle>Pharmacy Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Pharmacy Name</Label>
            <Input
              value={pharmacyName}
              onChange={(e) => setPharmacyName(e.target.value)}
            />
          </div>
          <div>
            <Label>Address</Label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div>
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <Label>Dark Mode</Label>
          <Switch checked={darkMode} onCheckedChange={setDarkMode} />
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Change Password</Label>
            <Input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="pt-4">
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  );
};

export default Settings;
