import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";



actor {
  type UserId = Nat;
  type MilestoneId = Nat;

  type Milestone = {
    milestoneId : MilestoneId;
    description : Text;
    targetCount : Nat;
  };

  let users = Map.empty<UserId, Text>();
  let milestones = Map.empty<MilestoneId, Milestone>();
  let milestoneProgress = Map.empty<UserId, Map.Map<MilestoneId, Nat>>();

  var currentAdmin : ?Principal = null;
  var subscriberCount = 92;

  // Initialize milestones
  milestones.add(
    1,
    {
      milestoneId = 1;
      description = "Subscribe to our channel";
      targetCount = 1;
    },
  );
  milestones.add(
    2,
    {
      milestoneId = 2;
      description = "Sign up for the newsletter";
      targetCount = 1;
    },
  );

  var nextUserId = 1;

  // Function to claim admin rights
  public shared ({ caller }) func claimAdmin() : async () {
    if (currentAdmin != null) {
      Runtime.trap("Admin rights have already been claimed.");
    };
    currentAdmin := ?caller;
  };

  public func addUser(name : Text) : async UserId {
    let userId = nextUserId;
    nextUserId += 1;
    users.add(userId, name);
    milestoneProgress.add(userId, Map.empty<MilestoneId, Nat>());
    userId;
  };

  public func completeMilestone(userId : UserId, milestoneId : MilestoneId) : async Bool {
    if (not users.containsKey(userId)) {
      return false;
    };

    switch (milestoneProgress.get(userId)) {
      case (null) {
        false;
      };
      case (?userProgress) {
        let current = switch (userProgress.get(milestoneId)) {
          case (null) { 0 };
          case (?value) { value };
        };
        userProgress.add(milestoneId, current + 1);
        true;
      };
    };
  };

  public query func checkMilestoneCompletion(userId : UserId, milestoneId : MilestoneId) : async Bool {
    switch (milestones.get(milestoneId)) {
      case (null) { false };
      case (?milestone) {
        switch (milestoneProgress.get(userId)) {
          case (null) { false };
          case (?userProgress) {
            switch (userProgress.get(milestoneId)) {
              case (null) { false };
              case (?progress) { progress >= milestone.targetCount };
            };
          };
        };
      };
    };
  };

  public func subscribe() : async Nat {
    subscriberCount += 1;
    subscriberCount;
  };

  public func updateSubscriberCount(newCount : Nat) : async () {
    switch (currentAdmin) {
      case (?_admin) {
        subscriberCount := newCount;
      };
      case (null) {
        Runtime.trap("Only an admin can update the subscriber count. ");
      };
    };
  };

  public query func getAdminPrincipal() : async ?Principal {
    currentAdmin;
  };

  public query func getSubscriberCount() : async Nat {
    subscriberCount;
  };
};
