import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Camera,
  MapPin,
  Calendar,
  Star,
  Users,
  Shield,
  Settings,
  Bell,
  Lock,
  Globe,
  Phone,
  Mail,
  Edit,
  Save,
  X
} from "lucide-react";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  // Mock user data
  const [userData, setUserData] = useState({
    name: "Alex Chen",
    age: 28,
    location: "Singapore",
    bio: "Digital nomad and adventure seeker! Love exploring new cultures, trying local cuisines, and meeting amazing people along the way. Always ready for the next adventure!",
    email: "alex.chen@example.com",
    phone: "+65 8123 4567",
    interests: ["Photography", "Hiking", "Food", "Culture", "Beach", "Adventure"],
    languages: ["English", "Mandarin", "Japanese"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=500&fit=crop"
    ],
    isVerified: true,
    joinDate: "January 2023"
  });

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    matchAlerts: true,
    messageAlerts: true,
    profileVisibility: "public",
    showOnline: true,
    twoFactorAuth: false,
    locationSharing: true
  });

  const profileStats = {
    tripsCompleted: 15,
    rating: 4.9,
    reviewCount: 28,
    connections: 47,
    yearsActive: 2
  };

  const recentReviews = [
    {
      id: "review-1",
      reviewer: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=150&h=150&fit=crop&crop=face"
      },
      rating: 5,
      text: "Alex was an amazing travel companion! Very organized and always up for new experiences.",
      trip: "Maldives Adventure",
      date: "2 weeks ago"
    },
    {
      id: "review-2",
      reviewer: {
        name: "Marco Rodriguez",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      },
      rating: 5,
      text: "Great photographer and very friendly. Made our Tokyo trip unforgettable!",
      trip: "Tokyo Food Tour",
      date: "1 month ago"
    }
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    console.log("Profile saved:", userData);
  };

  const handleSettingChange = (key: string, value: boolean | string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    console.log(`Setting ${key} changed to:`, value);
  };

  const handleAddPhoto = () => {
    console.log("Adding new photo");
  };

  const handleRemovePhoto = (index: number) => {
    const newPhotos = userData.photos.filter((_, i) => i !== index);
    setUserData(prev => ({ ...prev, photos: newPhotos }));
    console.log("Photo removed at index:", index);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Profile Avatar */}
              <div className="relative">
                <Avatar className="w-32 h-32">
                  <AvatarImage src={userData.avatar} alt={userData.name} />
                  <AvatarFallback className="text-2xl">{userData.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {userData.isVerified && (
                  <div className="absolute -top-2 -right-2 bg-blue-500 text-white p-2 rounded-full">
                    <Shield className="h-4 w-4" />
                  </div>
                )}
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute bottom-0 right-0"
                  onClick={handleAddPhoto}
                  data-testid="button-change-photo"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-bold">{userData.name}, {userData.age}</h1>
                    <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mt-1">
                      <MapPin className="h-4 w-4" />
                      <span>{userData.location}</span>
                      <span>•</span>
                      <span>Member since {userData.joinDate}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {userData.isVerified && (
                      <Badge className="bg-blue-500">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    <Badge variant="outline">
                      <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {profileStats.rating}
                    </Badge>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">{userData.bio}</p>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{profileStats.tripsCompleted}</div>
                    <div className="text-sm text-muted-foreground">Trips</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{profileStats.reviewCount}</div>
                    <div className="text-sm text-muted-foreground">Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{profileStats.connections}</div>
                    <div className="text-sm text-muted-foreground">Connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{profileStats.yearsActive}</div>
                    <div className="text-sm text-muted-foreground">Years Active</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
            <TabsTrigger value="photos" data-testid="tab-photos">Photos</TabsTrigger>
            <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
            <TabsTrigger value="settings" data-testid="tab-settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Profile Information</CardTitle>
                  <Button
                    variant={isEditing ? "default" : "outline"}
                    onClick={isEditing ? handleSaveProfile : () => setIsEditing(true)}
                    data-testid={isEditing ? "button-save-profile" : "button-edit-profile"}
                  >
                    {isEditing ? (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </>
                    ) : (
                      <>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Profile
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={userData.name}
                      onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                      disabled={!isEditing}
                      data-testid="input-profile-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={userData.location}
                      onChange={(e) => setUserData(prev => ({ ...prev, location: e.target.value }))}
                      disabled={!isEditing}
                      data-testid="input-profile-location"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={userData.bio}
                    onChange={(e) => setUserData(prev => ({ ...prev, bio: e.target.value }))}
                    disabled={!isEditing}
                    rows={4}
                    data-testid="textarea-profile-bio"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Interests</Label>
                  <div className="flex flex-wrap gap-2">
                    {userData.interests.map((interest) => (
                      <Badge key={interest} variant="secondary">
                        {interest}
                        {isEditing && (
                          <X className="h-3 w-3 ml-1 cursor-pointer" />
                        )}
                      </Badge>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        + Add Interest
                      </Button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Languages</Label>
                  <div className="flex flex-wrap gap-2">
                    {userData.languages.map((language) => (
                      <Badge key={language} variant="outline">
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Photos Tab */}
          <TabsContent value="photos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Photos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {userData.photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleRemovePhoto(index)}
                        data-testid={`button-remove-photo-${index}`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <div
                    className="h-48 border-2 border-dashed border-border rounded-lg flex items-center justify-center cursor-pointer hover-elevate"
                    onClick={handleAddPhoto}
                    data-testid="button-add-photo"
                  >
                    <div className="text-center">
                      <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Add Photo</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  Reviews ({profileStats.reviewCount})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentReviews.map((review) => (
                  <div key={review.id} className="border-b border-border last:border-0 pb-4 last:pb-0">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={review.reviewer.avatar} alt={review.reviewer.name} />
                        <AvatarFallback>{review.reviewer.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{review.reviewer.name}</h4>
                          <div className="flex items-center">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{review.text}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>Trip: {review.trip}</span>
                          <span>•</span>
                          <span>{review.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="email-notifications">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive updates via email</p>
                  </div>
                  <Switch
                    id="email-notifications"
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                    data-testid="switch-email-notifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="push-notifications">Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive push notifications on your device</p>
                  </div>
                  <Switch
                    id="push-notifications"
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
                    data-testid="switch-push-notifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="match-alerts">Match Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified when you have new matches</p>
                  </div>
                  <Switch
                    id="match-alerts"
                    checked={settings.matchAlerts}
                    onCheckedChange={(checked) => handleSettingChange('matchAlerts', checked)}
                    data-testid="switch-match-alerts"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="message-alerts">Message Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified for new messages</p>
                  </div>
                  <Switch
                    id="message-alerts"
                    checked={settings.messageAlerts}
                    onCheckedChange={(checked) => handleSettingChange('messageAlerts', checked)}
                    data-testid="switch-message-alerts"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Privacy Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="profile-visibility">Profile Visibility</Label>
                  <select
                    id="profile-visibility"
                    value={settings.profileVisibility}
                    onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-border bg-background"
                    data-testid="select-profile-visibility"
                  >
                    <option value="public">Public - Everyone can see your profile</option>
                    <option value="verified">Verified Only - Only verified users can see your profile</option>
                    <option value="connections">Connections Only - Only your connections can see your profile</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-online">Show Online Status</Label>
                    <p className="text-sm text-muted-foreground">Let others see when you're online</p>
                  </div>
                  <Switch
                    id="show-online"
                    checked={settings.showOnline}
                    onCheckedChange={(checked) => handleSettingChange('showOnline', checked)}
                    data-testid="switch-show-online"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="location-sharing">Location Sharing</Label>
                    <p className="text-sm text-muted-foreground">Share your location with potential matches</p>
                  </div>
                  <Switch
                    id="location-sharing"
                    checked={settings.locationSharing}
                    onCheckedChange={(checked) => handleSettingChange('locationSharing', checked)}
                    data-testid="switch-location-sharing"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="two-factor-auth">Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Switch
                    id="two-factor-auth"
                    checked={settings.twoFactorAuth}
                    onCheckedChange={(checked) => handleSettingChange('twoFactorAuth', checked)}
                    data-testid="switch-two-factor-auth"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Contact Information</Label>
                    <div className="space-y-3 mt-2">
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <Input
                          type="email"
                          value={userData.email}
                          onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="Email address"
                          data-testid="input-email"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <Input
                          type="tel"
                          value={userData.phone}
                          onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="Phone number"
                          data-testid="input-phone"
                        />
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" data-testid="button-change-password">
                    Change Password
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Button variant="outline" className="w-full" data-testid="button-deactivate-account">
                    Temporarily Deactivate Account
                  </Button>
                  <Button variant="destructive" className="w-full" data-testid="button-delete-account">
                    Permanently Delete Account
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Once you delete your account, all your data will be permanently removed and cannot be recovered.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}