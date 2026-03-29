import Map "mo:core/Map";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";

actor {
  type CustomerDemand = {
    id : Nat;
    name : Text;
    phone : Text;
    service : Text;
    details : Text;
    timestamp : Int;
  };

  type WorkerRegistration = {
    id : Nat;
    name : Text;
    phone : Text;
    service : Text;
    timestamp : Int;
  };

  module CustomerDemand {
    public func compareByTimestamp(d1 : CustomerDemand, d2 : CustomerDemand) : Order.Order {
      Int.compare(d1.timestamp, d2.timestamp);
    };
  };

  module WorkerRegistration {
    public func compareByTimestamp(w1 : WorkerRegistration, w2 : WorkerRegistration) : Order.Order {
      Int.compare(w1.timestamp, w2.timestamp);
    };
  };

  var demandId = 0;
  var workerId = 0;

  let demands = Map.empty<Nat, CustomerDemand>();
  let workers = Map.empty<Nat, WorkerRegistration>();

  public shared ({ caller }) func submitDemand(name : Text, phone : Text, service : Text, details : Text) : async Nat {
    let id = demandId;
    demandId += 1;

    let newDemand : CustomerDemand = {
      id;
      name;
      phone;
      service;
      details;
      timestamp = Time.now();
    };

    demands.add(id, newDemand);
    id;
  };

  public shared ({ caller }) func registerWorker(name : Text, phone : Text, service : Text) : async Nat {
    let id = workerId;
    workerId += 1;

    let newWorker : WorkerRegistration = {
      id;
      name;
      phone;
      service;
      timestamp = Time.now();
    };

    workers.add(id, newWorker);
    id;
  };

  public query ({ caller }) func getTodayDemandCounts() : async [(Text, Nat)] {
    let now = Time.now();
    let dayNanos = 86_400_000_000_000;
    let timeSinceMidnight = now % dayNanos;
    let startOfToday = now - timeSinceMidnight;

    let todayDemands = demands.values().toArray().filter(func(d) { d.timestamp >= startOfToday });

    let serviceCountMap = Map.empty<Text, Nat>();

    for (demand in todayDemands.values()) {
      switch (serviceCountMap.get(demand.service)) {
        case (null) {
          serviceCountMap.add(demand.service, 1);
        };
        case (?count) {
          serviceCountMap.add(demand.service, count + 1);
        };
      };
    };

    serviceCountMap.toArray();
  };

  public query ({ caller }) func getAllDemands() : async [CustomerDemand] {
    demands.values().toArray().sort(CustomerDemand.compareByTimestamp);
  };

  public query ({ caller }) func getAllWorkers() : async [WorkerRegistration] {
    workers.values().toArray().sort(WorkerRegistration.compareByTimestamp);
  };
};
