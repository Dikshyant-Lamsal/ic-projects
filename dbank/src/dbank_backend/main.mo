import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Float "mo:base/Float";

persistent actor DBank {

  // Persistent state
  var currentValue : Float = 0.0;

  // Transient state (reset on canister restart)
  stable var startTime : Time.Time = Time.now();

  public shared query func getTime() : async Time.Time {
    let currentTime : Time.Time = Time.now();
    Debug.print("Time: " # debug_show (currentTime));
    currentTime;
  };

  public shared func topUp(amount : Float) : async () {
    currentValue += amount;
    Debug.print(debug_show (currentValue));
  };

  public shared func withdraw(amount : Float) : async () {
    if (currentValue - amount >= 0.0) {
      currentValue -= amount;
      Debug.print(debug_show (currentValue));
    } else {
      Debug.print("Insufficient funds");
    };
  };

  public shared query func checkBalance() : async Float {
    currentValue;
  };

  public shared func compound() : async Float {
    let currentTime : Time.Time = Time.now();

    let elapsedTimeNs : Time.Time = currentTime - startTime;

    //Float.fromInt converts Int to Float 
    let elapsedTimeSec : Float = Float.fromInt(elapsedTimeNs) / 1_000_000_000.0;

    currentValue := currentValue * (1.001 ** elapsedTimeSec);
    startTime := Time.now();
    return currentValue;
  };
};
