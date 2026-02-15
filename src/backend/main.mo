import Map "mo:core/Map";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  public type VideoUrl = Text;
  public type ThumbnailPath = Text;
  public type SubscriptionType = { #monthly; #yearly };
  public type Profile = {
    name : Text;
    isPremium : Bool;
  };

  public type Cartoon = {
    title : Text;
    description : Text;
    thumbnailPath : ThumbnailPath;
    videoUrl : VideoUrl;
    category : Text;
    isPremiumExclusiveContent : Bool;
  };

  module Cartoon {
    public func compare(cartoon1 : Cartoon, cartoon2 : Cartoon) : Order.Order {
      Text.compare(cartoon1.title, cartoon2.title);
    };
  };

  let cartoons = Map.empty<Text, Cartoon>();
  let userFavorites = Map.empty<Principal, Set.Set<Text>>();
  let userProfiles = Map.empty<Principal, Profile>();
  var nextCartoonId = 0;

  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public shared ({ caller }) func createProfile(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };
    if (userProfiles.containsKey(caller)) { Runtime.trap("Profile created already. Use updateProfile to modify it.") };
    let profile : Profile = {
      name;
      isPremium = false;
    };
    userProfiles.add(caller, profile);
    userFavorites.add(caller, Set.empty<Text>());
  };

  public query ({ caller }) func getCallerUserProfile() : async ?Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?Profile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : Profile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func updateProfile(name : Text) : async Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };
    let existing = switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("Cannot update a profile that does not exist. ") };
      case (?profile) { profile };
    };

    let updatedProfile : Profile = {
      name;
      isPremium = existing.isPremium;
    };
    userProfiles.add(caller, updatedProfile);
    updatedProfile;
  };

  public shared ({ caller }) func upgradeToPremium(_subscriptionType : SubscriptionType) : async Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upgrade to premium");
    };
    let existing = switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist.") };
      case (?profile) { profile };
    };
    if (existing.isPremium) { Runtime.trap("User is already a premium user.") };
    let upgradedProfile : Profile = {
      name = existing.name;
      isPremium = true;
    };
    userProfiles.add(caller, upgradedProfile);
    upgradedProfile;
  };

  public shared ({ caller }) func downgradeFromPremium() : async Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can downgrade from premium");
    };
    let existing = switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist.") };
      case (?profile) { profile };
    };
    if (not existing.isPremium) { Runtime.trap("User is already a non-premium user.") };
    let downgradedProfile : Profile = {
      name = existing.name;
      isPremium = false;
    };
    userProfiles.add(caller, downgradedProfile);
    downgradedProfile;
  };

  public shared ({ caller }) func addCartoon(title : Text, description : Text, thumbnailPath : ThumbnailPath, videoUrl : VideoUrl, category : Text, isPremiumExclusiveContent : Bool) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add cartoons");
    };
    let id = nextCartoonId.toText();
    nextCartoonId += 1;
    cartoons.add(
      id,
      {
        title;
        description;
        thumbnailPath;
        videoUrl;
        category;
        isPremiumExclusiveContent;
      },
    );
    id;
  };

  public shared ({ caller }) func updateCartoon(id : Text, title : Text, description : Text, thumbnailPath : ThumbnailPath, videoUrl : VideoUrl, category : Text, isPremiumExclusiveContent : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update cartoons");
    };
    switch (cartoons.get(id)) {
      case (null) { Runtime.trap("Cartoon not found. ") };
      case (?_) {
        cartoons.add(
          id,
          {
            title;
            description;
            thumbnailPath;
            videoUrl;
            category;
            isPremiumExclusiveContent;
          },
        );
      };
    };
  };

  public shared ({ caller }) func removeCartoon(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can remove cartoons");
    };
    cartoons.remove(id);
  };

  public shared ({ caller }) func favoriteCartoon(cartoonId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can favorite cartoons");
    };
    switch (userFavorites.get(caller)) {
      case (null) { Runtime.trap("User favorites not found. ") };
      case (?favorites) {
        favorites.add(cartoonId);
      };
    };
  };

  public shared ({ caller }) func unfavoriteCartoon(cartoonId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unfavorite cartoons");
    };
    switch (userFavorites.get(caller)) {
      case (null) { Runtime.trap("User favorites not found. ") };
      case (?favorites) {
        favorites.remove(cartoonId);
      };
    };
  };

  public query func getAllCartoons() : async [(Text, Cartoon)] {
    cartoons.toArray();
  };

  public query ({ caller }) func getCartoon(id : Text) : async Cartoon {
    switch (cartoons.get(id)) {
      case (null) { Runtime.trap("Cartoon not found. ") };
      case (?cartoon) {
        if (cartoon.isPremiumExclusiveContent) {
          if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
            Runtime.trap("Unauthorized: Premium content requires authentication");
          };
          switch (userProfiles.get(caller)) {
            case (null) { Runtime.trap("User profile not found.") };
            case (?profile) {
              if (not profile.isPremium) {
                Runtime.trap("Unauthorized: Premium content requires premium subscription");
              };
            };
          };
        };
        cartoon;
      };
    };
  };

  public query ({ caller }) func getFavoriteCartoons() : async [Cartoon] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view favorites");
    };
    switch (userFavorites.get(caller)) {
      case (null) { [] };
      case (?favorites) {
        favorites.toArray().map(func(cartoonId) { cartoons.get(cartoonId) }).filter(func(cartoonOpt) { switch (cartoonOpt) { case (null) { false }; case (_) { true } } }).map(func(cartoonOpt) { switch (cartoonOpt) { case (null) { Runtime.trap("Unexpected null cartoon") }; case (?cartoon) { cartoon } } });
      };
    };
  };

  public query ({ caller }) func getFreeCartoons() : async [Cartoon] {
    cartoons.toArray().map(func((_, cartoon)) { cartoon }).filter(func(cartoon) { not cartoon.isPremiumExclusiveContent });
  };

  public query ({ caller }) func getPremiumCartoons() : async [Cartoon] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access premium cartoons");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User not found.") };
      case (?profile) {
        if (not profile.isPremium) { Runtime.trap("Only Premium users can access premium cartoons. ") };
        cartoons.toArray().map(func((_, cartoon)) { cartoon }).filter(func(cartoon) { cartoon.isPremiumExclusiveContent });
      };
    };
  };
};
