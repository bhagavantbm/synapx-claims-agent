
module.exports = function(data, missing) {
  if (missing.length) return { route: "Manual Review", reason: "Missing mandatory fields" };

  if (["fraud","staged","inconsistent"].some(w =>
    data.description?.toLowerCase().includes(w))) {
    return { route: "Investigation", reason: "Fraud keywords detected" };
  }

  if (data.claimType?.toLowerCase() === "injury") {
    return { route: "Specialist Queue", reason: "Injury claim" };
  }

  if (data.estimatedDamage < 25000) {
    return { route: "Fast-track", reason: "Low estimated damage" };
  }

  return { route: "Standard Processing", reason: "Default routing" };
};
